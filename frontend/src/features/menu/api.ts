import type { Category, Product } from "./data";

type ApiCategory = {
  id: number;
  name: string;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isProduct(value: unknown): value is Product {
  if (!isRecord(value)) return false;
  return (
    typeof value["id"] === "string" &&
    typeof value["name"] === "string" &&
    typeof value["description"] === "string" &&
    typeof value["category"] === "string" &&
    Number.isSafeInteger(value["price"]) &&
    Number(value["price"]) >= 0 &&
    typeof value["image"] === "string" &&
    (value["tag"] === undefined || typeof value["tag"] === "string")
  );
}

function isCategory(value: unknown): value is ApiCategory {
  return (
    isRecord(value) &&
    Number.isSafeInteger(value["id"]) &&
    Number(value["id"]) > 0 &&
    typeof value["name"] === "string"
  );
}

function getApiBaseUrl() {
  const apiUrl = import.meta.env["VITE_API_URL"]?.trim();
  if (!apiUrl) {
    throw new Error("VITE_API_URL não está configurada para o frontend.");
  }
  return apiUrl.replace(/\/+$/, "");
}

async function getPayload(path: string, signal?: AbortSignal): Promise<unknown> {
  const request: RequestInit = { headers: { Accept: "application/json" } };
  if (signal) request.signal = signal;

  let response: Response;
  try {
    response = await fetch(`${getApiBaseUrl()}${path}`, request);
  } catch (error) {
    if (signal?.aborted) throw error;
    throw new Error("Não foi possível conectar à API. Verifique se o backend está em execução.");
  }

  let payload: unknown;
  try {
    payload = await response.json();
  } catch {
    throw new Error("A API retornou uma resposta inválida.");
  }

  if (!response.ok) {
    const message =
      isRecord(payload) && typeof payload["message"] === "string"
        ? payload["message"]
        : "A API não conseguiu carregar os dados do cardápio.";
    throw new Error(message);
  }

  return payload;
}

export async function fetchProducts(signal?: AbortSignal): Promise<Product[]> {
  const payload = await getPayload("/products", signal);
  if (!isRecord(payload) || !Array.isArray(payload["products"])) {
    throw new Error("A API retornou uma lista de produtos inválida.");
  }
  const products: unknown[] = payload["products"];
  if (!products.every(isProduct)) {
    throw new Error("A API retornou dados de produto inválidos.");
  }
  return products.map((product) => {
    const filename = product.image.slice(product.image.lastIndexOf("/") + 1);
    return { ...product, image: `/images/${filename.replace(/\.webp$/i, ".jpg")}` };
  });
}

export async function fetchCategories(signal?: AbortSignal): Promise<Category[]> {
  const payload = await getPayload("/categories", signal);
  if (!isRecord(payload) || !Array.isArray(payload["categories"])) {
    throw new Error("A API retornou uma lista de categorias inválida.");
  }
  const categories: unknown[] = payload["categories"];
  if (!categories.every(isCategory)) {
    throw new Error("A API retornou dados de categoria inválidos.");
  }
  return categories.map((category) => category.name);
}
