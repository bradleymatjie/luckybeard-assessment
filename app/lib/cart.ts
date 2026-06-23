import type { CartItem } from "../types";

const cartKey = "cart";
const cartEvent = "cart-changed";

export function getCartSnapshot() {
  return localStorage.getItem(cartKey) ?? "[]";
}

export function getServerCartSnapshot() {
  return "[]";
}

export function parseCart(value: string): CartItem[] {
  try {
    return JSON.parse(value) as CartItem[];
  } catch {
    return [];
  }
}

export function subscribeToCart(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(cartEvent, callback);

  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(cartEvent, callback);
  };
}

export function saveCartItem(item: CartItem) {
  const cart = parseCart(getCartSnapshot());
  localStorage.setItem(cartKey, JSON.stringify([...cart, item]));
  window.dispatchEvent(new Event(cartEvent));
}

export function removeCartItem(index: number) {
  const cart = parseCart(getCartSnapshot());
  const nextCart = cart.filter((_, itemIndex) => itemIndex !== index);
  localStorage.setItem(cartKey, JSON.stringify(nextCart));
  window.dispatchEvent(new Event(cartEvent));
}
