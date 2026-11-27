import { describe, expect, it } from "vitest";
import { addToCart, setQuantity, decreaseQuantity, cartTotal, cartCount, canConfirm } from "./cart";
import { filterProducts, formatPrice, type Product } from "./data";
const product: Product = {
  id: "test",
  name: "Produto simulado",
  description: "",
  category: "Lanches",
  price: 2890,
  image: "",
};
const catalog: Product[] = [
  { ...product, id: "panino", name: "Panino da Casa" },
  { ...product, id: "caprese", name: "Sanduíche Caprese", price: 2490 },
];
describe("Regras do cardápio e pedido simulado", () => {
  it("começa com quantidade 1", () => expect(addToCart([], product)[0]?.quantity).toBe(1));
  it("adicionar novamente incrementa a quantidade", () =>
    expect(addToCart(addToCart([], product), product)[0]?.quantity).toBe(2));
  it("aumentar atualiza o subtotal por preço vezes quantidade", () =>
    expect(cartTotal(setQuantity(addToCart([], product), "test", 3))).toBe(8670));
  it("diminuir atualiza imediatamente o total", () =>
    expect(
      cartTotal(decreaseQuantity(setQuantity(addToCart([], product), "test", 3), "test")),
    ).toBe(5780));
  it("controle de diminuir não deixa a quantidade abaixo de 1", () =>
    expect(decreaseQuantity(addToCart([], product), "test")[0]?.quantity).toBe(1));
  it("quantidade zero remove o produto", () =>
    expect(setQuantity(addToCart([], product), "test", 0)).toEqual([]));
  it("soma todos os subtotais", () =>
    expect(
      cartTotal([
        { product, quantity: 2 },
        { product: { ...product, id: "other", price: 1290 }, quantity: 3 },
      ]),
    ).toBe(9650));
  it("indicador soma as quantidades", () => expect(cartCount([{ product, quantity: 3 }])).toBe(3));
  it("impede confirmação vazia", () => expect(canConfirm([])).toBe(false));
  it("permite confirmação com itens", () => expect(canConfirm(addToCart([], product))).toBe(true));
  it("filtro retorna somente a categoria escolhida", () =>
    expect(filterProducts("Lanches", catalog).map((p) => p.id)).toEqual(["panino", "caprese"]));
  it("Todos restaura todos os produtos", () =>
    expect(filterProducts("Todos", catalog)).toEqual(catalog));
  it("categoria sem produtos retorna lista vazia", () =>
    expect(filterProducts("Bebidas", [product])).toEqual([]));
  it("formata em reais com duas casas decimais", () =>
    expect(formatPrice(2890).replace(/\s/g, " ")).toBe("R$ 28,90"));
});
