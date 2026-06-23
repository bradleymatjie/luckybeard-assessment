import type { Item } from "../types";
import { Stars } from "./stars";

export function ProductInformation({ product }: { product: Item }) {
  const currentPrice = product.salePrice ?? product.price;

  return (
    <section>
      <p className="text-xs uppercase tracking-wider text-neutral-500">{product.category}</p>
      <h1 className="mt-1 text-3xl font-bold tracking-tight text-neutral-950 dark:text-white">{product.name}</h1>
      <p className="mt-1 text-xs text-neutral-500">SKU: {product.sku}</p>
      <div className="mt-3 text-sm">
        <Stars rating={product.rating} />
        <span className="ml-1 text-neutral-700 dark:text-neutral-300">({product.reviewCount} reviews)</span>
      </div>
      <div className="mt-5">
        {product.salePrice !== undefined && (
          <p className="text-sm text-neutral-500 line-through">
            {product.currency} {product.price.toFixed(2)}
          </p>
        )}
        <p className="text-3xl font-bold text-neutral-950 dark:text-white">
          {product.currency} {currentPrice.toFixed(2)}
        </p>
      </div>
      <p className={`mt-2 text-sm ${product.stock > 0 ? "text-emerald-400" : "text-red-400"}`}>
        {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
      </p>
      <p className="mt-4 text-sm leading-6 text-neutral-700 dark:text-neutral-300">{product.description}</p>
      <div className="mt-3 flex flex-wrap gap-2 text-xs font-semibold text-neutral-700 dark:text-neutral-300">
        {product.tags.map((tag) => <span key={tag}>#{tag}</span>)}
      </div>
    </section>
  );
}
