import Image from "next/image";
import Link from "next/link";
import { getRecommendations } from "../lib/api";
import type { Item } from "../types";

export async function Recommendations({ product }: { product: Item }) {
  let recommendations;

  try {
    recommendations = await getRecommendations(product.id, product.category);
  } catch {
    return (
      <section className="mt-10">
        <h2 className="text-sm font-semibold text-neutral-950 dark:text-white">You may also like</h2>
        <p className="mt-3 text-sm text-neutral-500">Could not load recommendations.</p>
      </section>
    );
  }

  return (
    <section className="mt-10">
      <h2 className="text-sm font-semibold text-neutral-950 dark:text-white">You may also like</h2>
      {recommendations.length ? (
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {recommendations.map((item) => (
            <article key={item.id} className="overflow-hidden rounded-sm border border-neutral-200 bg-white dark:border-transparent dark:bg-[#151515]">
              <div className="relative aspect-square bg-[radial-gradient(circle,#ffffff,#e5e5e5)] dark:bg-[radial-gradient(circle,#292929,#151515)]">
                <Image src={item.image} alt={item.name} fill className="object-contain p-5 brightness-0 opacity-60 dark:invert" sizes="(min-width: 1024px) 12vw, 45vw" />
              </div>
              <div className="p-3">
                <h3 className="truncate text-xs font-semibold text-neutral-950 dark:text-white">{item.name}</h3>
                <p className="mt-1 text-[11px] text-neutral-400">{product.currency} {item.price.toFixed(2)}</p>
                <Link href={`/?productId=${encodeURIComponent(item.id)}`} className="mt-2 inline-block text-[11px] text-neutral-700 underline underline-offset-2 dark:text-neutral-300">View product</Link>
              </div>
            </article>
          ))}
        </div>
      ) : <p className="mt-3 text-sm text-neutral-500">No recommendations available.</p>}
    </section>
  );
}
