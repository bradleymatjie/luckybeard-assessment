"use client";

import { useEffect, useMemo, useSyncExternalStore } from "react";
import type { Item } from "../types";

const storageKey = "recentlyViewed";
const storageEvent = "recently-viewed-change";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(storageEvent, callback);

  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(storageEvent, callback);
  };
}

function getSnapshot() {
  return localStorage.getItem(storageKey) ?? "[]";
}

function getServerSnapshot() {
  return "[]";
}

function parseItems(value: string): Item[] {
  try {
    return JSON.parse(value) as Item[];
  } catch {
    return [];
  }
}

export function RecentlyViewed({ product }: { product: Item }) {
  const storedItems = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const items = useMemo(() => parseItems(storedItems), [storedItems]);

  useEffect(() => {
    const next = [product, ...items.filter((item) => item.id !== product.id)].slice(0, 5);
    const serializedItems = JSON.stringify(next);

    if (serializedItems !== storedItems) {
      localStorage.setItem(storageKey, serializedItems);
      window.dispatchEvent(new Event(storageEvent));
    }
  }, [items, product, storedItems]);

  useEffect(() => {
    void fetch("/api/analytics/product-view", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        productId: product.id,
        name: product.name,
        category: product.category,
        viewedAt: new Date().toISOString(),
      }),
    }).catch(() => undefined);
  }, [product]);

  return (
    <section className="mt-12">
      <h2 className="text-2xl font-semibold">Recently viewed</h2>
      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {items.map((item) => (
          <article key={item.id} className="border p-3">
            <h3 className="font-semibold">{item.name}</h3>
            <p>{item.currency} {item.price.toFixed(2)}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
