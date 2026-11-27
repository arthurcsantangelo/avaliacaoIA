import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import test from "node:test";
import app from "../src/app.js";
import { seedInitialData } from "../src/config/seed.js";
import { sequelize, validateDatabaseConfig } from "../src/config/database.js";

const databaseConfigured = ["DB_HOST", "DB_NAME", "DB_USER"].every((name) =>
  process.env[name]?.trim(),
);

test(
  "PostgreSQL API health, categories, products and CRUD",
  { skip: !databaseConfigured && "Set DB_HOST, DB_NAME and DB_USER to run database integration tests." },
  async (t) => {
    let server;
    let createdProductId;
    let origin;

    try {
      validateDatabaseConfig();
      await sequelize.authenticate();
      await sequelize.sync();
      await seedInitialData();

      server = app.listen(0);
      await new Promise((resolve, reject) => {
        server.once("listening", resolve);
        server.once("error", reject);
      });
      origin = `http://127.0.0.1:${server.address().port}`;

      const getJson = async (path) => {
        const response = await fetch(`${origin}${path}`);
        return { response, body: response.status === 204 ? null : await response.json() };
      };

      const health = await getJson("/api/health");
      assert.equal(health.response.status, 200);
      assert.deepEqual(health.body, { status: "ok" });

      const categories = await getJson("/api/categories");
      assert.equal(categories.response.status, 200);
      const categoryNames = categories.body.categories.map((category) => category.name);
      for (const name of ["Lanches", "Pratos", "Sobremesas", "Bebidas"]) {
        assert.ok(categoryNames.includes(name));
      }
      const sandwichCategory = categories.body.categories.find(
        (category) => category.name === "Lanches",
      );
      assert.ok(sandwichCategory);

      const products = await getJson("/api/products");
      assert.equal(products.response.status, 200);
      assert.ok(products.body.products.length >= 6);
      assert.ok(products.body.products.every((product) => typeof product.id === "string"));
      const expectedSeedProducts = [
        {
          id: "panino",
          name: "Panino da Casa",
          description: "Ciabatta artesanal, presunto cru, mozzarella e rúcula fresca.",
          price: 2890,
          category: "Lanches",
          image: "/__l5e/assets-v1/650d4dd0-a861-431b-9a41-f02d331d8342/panino.webp",
          tag: "Favorito da casa",
        },
        {
          id: "caprese",
          name: "Sanduíche Caprese",
          description: "Tomate, mozzarella fresca e manjericão na nossa ciabatta.",
          price: 2490,
          category: "Lanches",
          image: "/__l5e/assets-v1/c4847e06-ea2c-443e-88a3-4f1c13a60bea/caprese.webp",
          tag: "Vegetariano",
        },
        {
          id: "penne",
          name: "Penne al Pomodoro",
          description: "Penne ao molho de tomates, finalizado com parmesão e manjericão.",
          price: 3490,
          category: "Pratos",
          image: "/__l5e/assets-v1/323b427c-0de9-42ac-a977-75714816cfe1/penne.webp",
        },
        {
          id: "ratatouille",
          name: "Ratatouille do Bistrô",
          description: "Legumes delicadamente assados, molho de tomates e ervas frescas.",
          price: 3290,
          category: "Pratos",
          image: "/__l5e/assets-v1/561f8c22-4022-46fc-86eb-0bc11ae9483c/ratatouille.webp",
          tag: "Vegetariano",
        },
        {
          id: "tiramisu",
          name: "Tiramisù da Casa",
          description: "Camadas de mascarpone, biscoitos com café e um toque de cacau.",
          price: 1890,
          category: "Sobremesas",
          image: "/__l5e/assets-v1/db4c337a-a639-4104-ab1c-2ad72786907d/tiramisu.webp",
        },
        {
          id: "limonada",
          name: "Limonada Siciliana",
          description: "Limão-siciliano, hortelã e gelo. Leve, fresca e feita na hora.",
          price: 1290,
          category: "Bebidas",
          image: "/__l5e/assets-v1/88fcd37c-cfbf-4854-b7b8-e6f285d47967/limonada.webp",
        },
      ];
      for (const expected of expectedSeedProducts) {
        const matches = products.body.products.filter((product) => product.id === expected.id);
        assert.equal(matches.length, 1);
        for (const [field, value] of Object.entries(expected)) {
          assert.equal(matches[0][field], value);
        }
      }

      const originalSeededProducts = products.body.products
        .filter((product) => expectedSeedProducts.some((seed) => seed.id === product.id))
        .sort((left, right) => left.id.localeCompare(right.id));
      await seedInitialData();
      const categoriesAfterSecondSeed = await getJson("/api/categories");
      for (const name of ["Lanches", "Pratos", "Sobremesas", "Bebidas"]) {
        assert.equal(
          categoriesAfterSecondSeed.body.categories.filter((category) => category.name === name)
            .length,
          1,
        );
      }
      const productsAfterSecondSeed = await getJson("/api/products");
      const seededProductsAfterSecondRun = productsAfterSecondSeed.body.products
        .filter((product) => expectedSeedProducts.some((seed) => seed.id === product.id))
        .sort((left, right) => left.id.localeCompare(right.id));
      assert.equal(seededProductsAfterSecondRun.length, 6);
      assert.deepEqual(seededProductsAfterSecondRun, originalSeededProducts);

      const missingProduct = await getJson("/api/products/does-not-exist");
      assert.equal(missingProduct.response.status, 404);
      const invalidProductId = await getJson("/api/products/%20");
      assert.equal(invalidProductId.response.status, 400);
      const missingCategory = await getJson("/api/categories/999999999");
      assert.equal(missingCategory.response.status, 404);

      const invalidCreate = await fetch(`${origin}/api/products`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name: "Preço inválido",
          description: "Produto de teste",
          price: -1,
          categoryId: sandwichCategory.id,
        }),
      });
      assert.equal(invalidCreate.status, 400);

      const createResponse = await fetch(`${origin}/api/products`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name: `Produto de teste ${randomUUID()}`,
          description: "Registro temporário para validar a API.",
          price: 1234,
          categoryId: sandwichCategory.id,
          image: null,
        }),
      });
      assert.equal(createResponse.status, 201);
      const created = (await createResponse.json()).product;
      createdProductId = created.id;
      assert.equal(typeof created.id, "string");
      assert.equal(created.price, 1234);

      const found = await getJson(`/api/products/${encodeURIComponent(createdProductId)}`);
      assert.equal(found.response.status, 200);
      assert.equal(found.body.product.id, createdProductId);

      const updateResponse = await fetch(
        `${origin}/api/products/${encodeURIComponent(createdProductId)}`,
        {
          method: "PUT",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ price: 1500 }),
        },
      );
      assert.equal(updateResponse.status, 200);
      assert.equal((await updateResponse.json()).product.price, 1500);

      const deleteResponse = await fetch(
        `${origin}/api/products/${encodeURIComponent(createdProductId)}`,
        { method: "DELETE" },
      );
      assert.equal(deleteResponse.status, 204);
      createdProductId = undefined;

      const deleted = await getJson(`/api/products/${encodeURIComponent(created.id)}`);
      assert.equal(deleted.response.status, 404);
    } finally {
      if (createdProductId) {
        await fetch(`${origin}/api/products/${encodeURIComponent(createdProductId)}`, {
          method: "DELETE",
        });
      }
      if (server) {
        await new Promise((resolve, reject) => {
          server.close((error) => (error ? reject(error) : resolve()));
        });
      }
      await sequelize.close();
    }
  },
);
