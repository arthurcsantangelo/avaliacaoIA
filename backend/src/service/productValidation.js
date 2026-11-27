import { badRequest } from "./errors.js";

const allowedFields = new Set(["name", "description", "price", "categoryId", "image", "tag"]);

function validateText(value, field, maxLength, allowNull = false) {
  if (value === null && allowNull) {
    return null;
  }
  if (typeof value !== "string" || !value.trim() || value.trim().length > maxLength) {
    throw badRequest(`${field} deve ser um texto não vazio de até ${maxLength} caracteres.`);
  }
  return value.trim();
}

export function validateProductId(id) {
  if (typeof id !== "string" || !id.trim() || id.trim() !== id || id.length > 80) {
    throw badRequest("O ID do produto deve ser uma string válida de até 80 caracteres.");
  }
  return id;
}

export function validateProductData(data, { partial = false } = {}) {
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    throw badRequest("O corpo da requisição deve ser um objeto JSON.");
  }

  const fields = Object.keys(data);
  const unknownFields = fields.filter((field) => !allowedFields.has(field));
  if (unknownFields.length > 0) {
    throw badRequest(`Campo(s) não permitido(s): ${unknownFields.join(", ")}.`);
  }
  if (partial && fields.length === 0) {
    throw badRequest("Informe ao menos um campo para atualizar.");
  }

  const requiredFields = ["name", "description", "price", "categoryId"];
  if (!partial) {
    const missingFields = requiredFields.filter((field) => !Object.hasOwn(data, field));
    if (missingFields.length > 0) {
      throw badRequest(`Campos obrigatórios ausentes: ${missingFields.join(", ")}.`);
    }
  }

  const result = {};
  if (Object.hasOwn(data, "name")) {
    result.name = validateText(data.name, "name", 120);
  }
  if (Object.hasOwn(data, "description")) {
    result.description = validateText(data.description, "description", 2000);
  }
  if (Object.hasOwn(data, "price")) {
    if (!Number.isSafeInteger(data.price) || data.price < 0) {
      throw badRequest("price deve ser um inteiro não negativo em centavos.");
    }
    result.price = data.price;
  }
  if (Object.hasOwn(data, "categoryId")) {
    if (!Number.isSafeInteger(data.categoryId) || data.categoryId < 1) {
      throw badRequest("categoryId deve ser um inteiro positivo.");
    }
    result.categoryId = data.categoryId;
  }
  if (Object.hasOwn(data, "image")) {
    if (data.image !== null && (typeof data.image !== "string" || !data.image.trim())) {
      throw badRequest("image deve ser uma string não vazia ou null.");
    }
    result.image = data.image === null ? null : data.image.trim();
  }
  if (Object.hasOwn(data, "tag")) {
    result.tag = validateText(data.tag, "tag", 80, true);
  }

  return result;
}
