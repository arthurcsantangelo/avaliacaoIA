import type { Product } from "./data";
export type CartItem = { product: Product; quantity: number };
export function addToCart(items: CartItem[], product: Product): CartItem[] {
  const existing = items.some((item) => item.product.id === product.id);
  return existing
    ? items.map((item) =>
        item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
      )
    : [...items, { product, quantity: 1 }];
}
export function setQuantity(items: CartItem[], id: string, quantity: number): CartItem[] {
  if (quantity <= 0) return items.filter((item) => item.product.id !== id);
  return items.map((item) =>
    item.product.id === id ? { ...item, quantity: Math.floor(quantity) } : item,
  );
}
export function decreaseQuantity(items: CartItem[], id: string): CartItem[] {
  return items.map((item) =>
    item.product.id === id ? { ...item, quantity: Math.max(1, item.quantity - 1) } : item,
  );
}
export function cartTotal(items: CartItem[]) {
  return items.reduce((total, item) => total + item.product.price * item.quantity, 0);
}
export function cartCount(items: CartItem[]) {
  return items.reduce((total, item) => total + item.quantity, 0);
}
export function canConfirm(items: CartItem[]) {
  return items.length > 0;
}
