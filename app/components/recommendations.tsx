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
      <section className="mt-12">
        <h2 className="text-2xl font-semibold">You may also like</h2>
        <p className="mt-3">Could not load recommendations.</p>
      </section>
    );
  }

  return (
    <section className="mt-12">
      <h2 className="text-2xl font-semibold">You may also like</h2>
      {recommendations.length ? (
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {recommendations.map((item) => (
            <article key={item.id}>
              <div className="relative aspect-square bg-neutral-100">
                <Image src={item.image} alt={item.name} fill className="object-cover" sizes="(min-width: 1024px) 25vw, 50vw" />
              </div>
              <h3 className="mt-2 font-semibold">{item.name}</h3>
              <p>{product.currency} {item.price.toFixed(2)}</p>
              <Link href={`/?productId=${encodeURIComponent(item.id)}`} className="underline">View product</Link>
            </article>
          ))}
        </div>
      ) : <p className="mt-3">No recommendations available.</p>}
    </section>
  );
}
