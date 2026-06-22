import type { Item } from "../types";
import { Stars } from "./stars";

export function ProductInformation({ product }: { product: Item }) {
  const currentPrice = product.salePrice ?? product.price;

  return (
    <section>
      <p className="text-sm uppercase tracking-wide text-neutral-500">{product.category}</p>
      <h1 className="mt-1 text-3xl font-bold">{product.name}</h1>
      <p className="mt-1 text-sm text-neutral-500">SKU: {product.sku}</p>
      <div className="mt-3">
        <Stars rating={product.rating} />
        <span> ({product.reviewCount} reviews)</span>
      </div>
      <div className="mt-6">
        {product.salePrice !== undefined && (
          <p className="text-neutral-500 line-through">
            {product.currency} {product.price.toFixed(2)}
          </p>
        )}
        <p className="text-3xl font-semibold">
          {product.currency} {currentPrice.toFixed(2)}
        </p>
      </div>
      <p className="mt-3">{product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {product.tags.map((tag) => <span key={tag}>#{tag}</span>)}
      </div>
    </section>
  );
}
