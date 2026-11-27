import { Category } from "../model/index.js";
import { badRequest, notFound } from "./errors.js";

function validateCategoryId(id) {
  if (!/^[1-9]\d*$/.test(id)) {
    throw badRequest("O ID da categoria deve ser um inteiro positivo.");
  }

  const numericId = Number(id);
  if (!Number.isSafeInteger(numericId)) {
    throw badRequest("O ID da categoria está fora do intervalo permitido.");
  }
  return numericId;
}

function serializeCategory(category) {
  return { id: category.id, name: category.name };
}

class CategoryService {
  async findAll() {
    const categories = await Category.findAll({ order: [["id", "ASC"]] });
    return categories.map(serializeCategory);
  }

  async findById(id) {
    const category = await Category.findByPk(validateCategoryId(id));
    if (!category) {
      throw notFound("Categoria não encontrada.");
    }
    return serializeCategory(category);
  }
}

export default new CategoryService();
