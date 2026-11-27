import { afterEach, describe, expect, it, vi } from "vitest";
import { fetchCategories, fetchProducts } from "./api";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe("menu API client", () => {
  it("fetches and validates products using VITE_API_URL", async () => {
    vi.stubEnv("VITE_API_URL", "http://localhost:3000/api/");
    const products = [
      {
        id: "panino",
        name: "Panino da Casa",
        description: "Ciabatta artesanal.",
        category: "Lanches",
        categoryId: 1,
        price: 2890,
        image: "/__l5e/assets-v1/650d4dd0-a861-431b-9a41-f02d331d8342/panino.webp",
      },
    ];
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ products }),
    });
    vi.stubGlobal("fetch", fetchMock);

    await expect(fetchProducts()).resolves.toEqual([
      { ...products[0], image: "/images/panino.jpg" },
    ]);
    expect(fetchMock).toHaveBeenCalledWith(
      "http://localhost:3000/api/products",
      expect.objectContaining({ headers: { Accept: "application/json" } }),
    );
  });

  it("loads category names from the API", async () => {
    vi.stubEnv("VITE_API_URL", "http://localhost:3000/api");
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({
          categories: [
            { id: 1, name: "Lanches" },
            { id: 2, name: "Pratos" },
          ],
        }),
      }),
    );

    await expect(fetchCategories()).resolves.toEqual(["Lanches", "Pratos"]);
  });

  it("reports API errors and invalid product data instead of falling back", async () => {
    vi.stubEnv("VITE_API_URL", "http://localhost:3000/api");
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce({
        ok: false,
        json: async () => ({ message: "Banco indisponível." }),
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ products: [{ id: "invalid" }] }),
      });
    vi.stubGlobal("fetch", fetchMock);

    await expect(fetchProducts()).rejects.toThrow("Banco indisponível.");
    await expect(fetchProducts()).rejects.toThrow("dados de produto inválidos");
  });
});
