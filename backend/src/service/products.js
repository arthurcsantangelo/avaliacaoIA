import { Category, Product } from "../model/index.js";
import { badRequest, notFound } from "./errors.js";
import { validateProductData, validateProductId } from "./productValidation.js";

const categoryInclude = {
  model: Category,
  as: "category",
  attributes: ["id", "name"],
};

function serializeProduct(product) {
  return {
    id: String(product.id),
    name: product.name,
    description: product.description,
    price: product.price,
    category: product.category.name,
    categoryId: product.categoryId,
    image: product.image || "",
    ...(product.tag ? { tag: product.tag } : {}),
  };
}

async function findProductOrFail(id) {
  const product = await Product.findByPk(validateProductId(id), {
    include: [categoryInclude],
  });
  if (!product) {
    throw notFound("Produto não encontrado.");
  }
  return product;
}

async function validateCategory(categoryId) {
  const category = await Category.findByPk(categoryId);
  if (!category) {
    throw badRequest("A categoria informada não existe.");
  }
}

class ProductService {
  async findAll() {
    const products = await Product.findAll({
      include: [categoryInclude],
      order: [
        ["createdAt", "ASC"],
        ["id", "ASC"],
      ],
    });
    return products.map(serializeProduct);
  }

  async findById(id) {
    return serializeProduct(await findProductOrFail(id));
  }

  async create(data) {
    const productData = validateProductData(data);
    await validateCategory(productData.categoryId);
    const product = await Product.create(productData);
    return this.findById(String(product.id));
  }

  async update(id, data) {
    const product = await findProductOrFail(id);
    const productData = validateProductData(data, { partial: true });
    if (Object.hasOwn(productData, "categoryId")) {
      await validateCategory(productData.categoryId);
    }
    await product.update(productData);
    return this.findById(String(product.id));
  }

  async delete(id) {
    const product = await findProductOrFail(id);
    await product.destroy();
  }
}

export default new ProductService();
