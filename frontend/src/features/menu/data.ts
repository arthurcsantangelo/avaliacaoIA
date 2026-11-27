export const ALL_CATEGORY = "Todos";
export type Category = string;
export type Product = {
  id: string;
  name: string;
  description: string;
  category: Category;
  price: number;
  image: string;
  tag?: string;
};

export function filterProducts(category: Category, catalog: Product[]) {
  return category === ALL_CATEGORY
    ? catalog
    : catalog.filter((product) => product.category === category);
}

export function formatPrice(cents: number) {
  return new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(cents / 100);
}
