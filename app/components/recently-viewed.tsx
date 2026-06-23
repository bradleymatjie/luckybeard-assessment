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
    <section className="mt-4 min-w-0 border-t border-neutral-200 pt-8 lg:col-span-2 dark:border-neutral-800">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">Your history</p>
        <h2 className="mt-1 text-2xl font-bold tracking-tight text-neutral-950 dark:text-white">Recently viewed</h2>
      </div>

      <div className="mt-5 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4">
        {items.map((item) => (
          <article key={item.id} className="w-64 shrink-0 snap-start overflow-hidden rounded-3xl border border-neutral-200 bg-white shadow-sm transition-transform hover:-translate-y-1 dark:border-zinc-800 dark:bg-zinc-950 dark:shadow-none sm:w-72">
            <div className="relative aspect-[4/3] overflow-hidden bg-neutral-100 dark:bg-zinc-900">
              {item.images[0] && (
                <Image src={item.images[0]} alt={item.name} fill className="object-cover" sizes="288px" />
              )}
            </div>
            <div className="p-5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500">{item.category}</p>
              <h3 className="mt-1 truncate text-base font-bold tracking-tight text-neutral-950 dark:text-white">{item.name}</h3>
              <p className="mt-3 text-sm font-semibold text-neutral-700 dark:text-neutral-300">{item.currency} {item.price.toFixed(2)}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
