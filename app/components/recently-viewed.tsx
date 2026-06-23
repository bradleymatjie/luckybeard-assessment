"use client";

import { useEffect, useState } from "react";
import type { Item } from "../types";

const storageKey = "recentlyViewed";

function readItems(): Item[] {
  try {
    return JSON.parse(localStorage.getItem(storageKey) ?? "[]") as Item[];
  } catch {
    return [];
  }
}

export function RecentlyViewed({ product }: { product: Item }) {
  const [items, setItems] = useState<Item[]>([]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const next = [product, ...readItems().filter((item) => item.id !== product.id)].slice(0, 5);
      localStorage.setItem(storageKey, JSON.stringify(next));
      setItems(next);
    }, 0);

    return () => window.clearTimeout(timer);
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
