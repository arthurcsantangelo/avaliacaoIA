import { Category, Product } from "../model/index.js";

const categorySeeds = ["Lanches", "Pratos", "Sobremesas", "Bebidas"];

const productSeeds = [
  {
    id: "panino",
    name: "Panino da Casa",
    description: "Ciabatta artesanal, presunto cru, mozzarella e rúcula fresca.",
    category: "Lanches",
    price: 2890,
    image: "/__l5e/assets-v1/650d4dd0-a861-431b-9a41-f02d331d8342/panino.webp",
    tag: "Favorito da casa",
  },
  {
    id: "caprese",
    name: "Sanduíche Caprese",
    description: "Tomate, mozzarella fresca e manjericão na nossa ciabatta.",
    category: "Lanches",
    price: 2490,
    image: "/__l5e/assets-v1/c4847e06-ea2c-443e-88a3-4f1c13a60bea/caprese.webp",
    tag: "Vegetariano",
  },
  {
    id: "penne",
    name: "Penne al Pomodoro",
    description: "Penne ao molho de tomates, finalizado com parmesão e manjericão.",
    category: "Pratos",
    price: 3490,
    image: "/__l5e/assets-v1/323b427c-0de9-42ac-a977-75714816cfe1/penne.webp",
  },
  {
    id: "ratatouille",
    name: "Ratatouille do Bistrô",
    description: "Legumes delicadamente assados, molho de tomates e ervas frescas.",
    category: "Pratos",
    price: 3290,
    image: "/__l5e/assets-v1/561f8c22-4022-46fc-86eb-0bc11ae9483c/ratatouille.webp",
    tag: "Vegetariano",
  },
  {
    id: "tiramisu",
    name: "Tiramisù da Casa",
    description: "Camadas de mascarpone, biscoitos com café e um toque de cacau.",
    category: "Sobremesas",
    price: 1890,
    image: "/__l5e/assets-v1/db4c337a-a639-4104-ab1c-2ad72786907d/tiramisu.webp",
  },
  {
    id: "limonada",
    name: "Limonada Siciliana",
    description: "Limão-siciliano, hortelã e gelo. Leve, fresca e feita na hora.",
    category: "Bebidas",
    price: 1290,
    image: "/__l5e/assets-v1/88fcd37c-cfbf-4854-b7b8-e6f285d47967/limonada.webp",
  },
];

export async function seedInitialData() {
  const categories = new Map();

  for (const name of categorySeeds) {
    const [category] = await Category.findOrCreate({
      where: { name },
      defaults: { name },
    });
    categories.set(name, category);
  }

  for (const product of productSeeds) {
    const { category: categoryName, ...attributes } = product;
    const category = categories.get(categoryName);
    if (!category) {
      throw new Error(`Categoria de seed não encontrada: ${categoryName}`);
    }

    await Product.findOrCreate({
      where: { id: product.id },
      defaults: { ...attributes, categoryId: category.id },
    });
  }
}
