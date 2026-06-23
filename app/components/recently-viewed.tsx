"use client";

import Image from "next/image";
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
    <section className="mt-9">
      <h2 className="text-sm font-semibold text-neutral-950 dark:text-white">Recently viewed</h2>
      <div className="mt-4 grid gap-2">
        {items.map((item) => (
          <article key={item.id} className="flex items-center gap-3 rounded-sm border border-neutral-200 bg-white p-2 dark:border-transparent dark:bg-[#151515]">
            <div className="relative size-16 shrink-0 bg-neutral-200">
              {item.images[0] && (
                <Image src={item.images[0]} alt="" fill className="object-contain p-2" sizes="64px" />
              )}
            </div>
            <div className="min-w-0">
              <h3 className="truncate text-xs font-semibold text-neutral-950 dark:text-white">{item.name}</h3>
              <p className="mt-2 text-[11px] text-neutral-700 dark:text-neutral-300">{item.currency} {item.price.toFixed(2)}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
