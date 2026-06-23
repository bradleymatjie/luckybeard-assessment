"use client";

import Image from "next/image";
import { useMemo, useState, useSyncExternalStore } from "react";
import {
  getCartSnapshot,
  getServerCartSnapshot,
  parseCart,
  removeCartItem,
  subscribeToCart,
} from "../lib/cart";

export function CartWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const snapshot = useSyncExternalStore(
    subscribeToCart,
    getCartSnapshot,
    getServerCartSnapshot,
  );
  const items = useMemo(() => parseCart(snapshot), [snapshot]);
  const itemCount = items.reduce((total, item) => total + item.quantity, 0);

  return (
    <div className="fixed top-5 right-5 z-50">
      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-label={`Cart with ${itemCount} items`}
        aria-expanded={isOpen}
        aria-controls="cart-panel"
        className="relative grid size-12 place-items-center rounded-full border border-neutral-300 bg-white text-neutral-900 shadow-lg transition hover:scale-105 dark:border-neutral-700 dark:bg-neutral-900 dark:text-white"
      >
        <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M3 4h2l2.2 10.2a2 2 0 0 0 2 1.6h7.9a2 2 0 0 0 2-1.6L20.5 8H6" />
          <circle cx="10" cy="20" r="1" />
          <circle cx="18" cy="20" r="1" />
        </svg>
        {itemCount > 0 && (
          <span className="absolute -top-1 -right-1 grid min-w-5 place-items-center rounded-full bg-amber-500 px-1 text-[11px] font-bold leading-5 text-black">
            {itemCount}
          </span>
        )}
      </button>

      <section
        id="cart-panel"
        aria-label="Cart items"
        aria-hidden={!isOpen}
        inert={!isOpen}
        className={`fixed inset-y-0 right-0 z-40 flex w-[min(24rem,100vw)] flex-col border-l border-neutral-200 bg-white px-5 pt-20 pb-5 text-neutral-900 shadow-2xl transition-transform duration-300 ease-out dark:border-neutral-700 dark:bg-[#141414] dark:text-neutral-100 ${
          isOpen ? "translate-x-0" : "pointer-events-none translate-x-full"
        }`}
      >
          <div className="flex shrink-0 items-center justify-between border-b border-neutral-200 pb-4 dark:border-neutral-800">
            <h2 className="text-lg font-semibold">Your cart</h2>
            <div className="flex items-center gap-3">
              <span className="text-xs text-neutral-500">{itemCount} items</span>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close cart"
                className="grid size-8 place-items-center rounded-full text-neutral-500 transition hover:bg-neutral-100 hover:text-neutral-950 dark:hover:bg-neutral-800 dark:hover:text-white"
              >
                <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="m6 6 12 12M18 6 6 18" />
                </svg>
              </button>
            </div>
          </div>

          {items.length ? (
            <div className="mt-4 flex-1 space-y-3 overflow-y-auto pr-1">
              {items.map((item, index) => (
                <article key={`${item.productId}-${index}`} className="flex gap-4 border-b border-neutral-200 pb-4 dark:border-neutral-800">
                  <div className="relative size-20 shrink-0 rounded bg-neutral-100 dark:bg-neutral-800">
                    {item.selectedImage && (
                      <Image src={item.selectedImage} alt="" fill className="object-contain p-3" sizes="80px" />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="truncate text-sm font-semibold">{item.name ?? `Product ${item.productId}`}</h3>
                      <button
                        type="button"
                        onClick={() => removeCartItem(index)}
                        aria-label={`Remove ${item.name ?? `product ${item.productId}`} from cart`}
                        className="shrink-0 text-xs text-neutral-500 underline underline-offset-2 transition hover:text-red-600 dark:hover:text-red-400"
                      >
                        Remove
                      </button>
                    </div>
                    <p className="mt-1 text-xs text-neutral-500">Quantity: {item.quantity}</p>
                    {item.price !== undefined && (
                      <p className="mt-1 text-xs font-medium">{item.currency} {(item.price * item.quantity).toFixed(2)}</p>
                    )}
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <p className="mt-4 text-sm text-neutral-500">Your cart is empty.</p>
          )}
      </section>
    </div>
  );
}
