import Link from "next/link";
import { Suspense } from "react";
import type { Item, ReviewSort } from "../types";
import { Reviews } from "./reviews";
import { ReviewsSkeleton } from "./skeletons";

type ProductTab = "description" | "reviews" | "delivery";

const tabs: { value: ProductTab; label: string }[] = [
  { value: "description", label: "Description" },
  { value: "reviews", label: "Reviews" },
  { value: "delivery", label: "Delivery" },
];

export function ProductTabs({
  product,
  activeTab,
  sort,
}: {
  product: Item;
  activeTab: ProductTab;
  sort: ReviewSort;
}) {
  return (
    <section className="mt-12">
      <nav aria-label="Product information" className="flex gap-4 border-b">
        {tabs.map((tab) => (
          <Link
            key={tab.value}
            href={{
              pathname: "/",
              query: {
                productId: product.id,
                tab: tab.value,
                ...(tab.value === "reviews" && { sort }),
              },
            }}
            aria-current={activeTab === tab.value ? "page" : undefined}
            className={`border-b-2 px-1 py-3 ${
              activeTab === tab.value
                ? "border-black font-semibold"
                : "border-transparent text-neutral-500"
            }`}
          >
            {tab.label}
          </Link>
        ))}
      </nav>

      {activeTab === "description" && (
        <div className="pt-6">
          <h2 className="text-2xl font-semibold">Description</h2>
          <p className="mt-3 leading-7">{product.description}</p>
        </div>
      )}

      {activeTab === "reviews" && (
        <Suspense fallback={<ReviewsSkeleton />}>
          <Reviews productId={product.id} sort={sort} />
        </Suspense>
      )}

      {activeTab === "delivery" && (
        <div className="pt-6">
          <h2 className="text-2xl font-semibold">Delivery and returns</h2>
          <p className="mt-3">
            Delivery estimates are calculated using stock availability and your postcode.
          </p>
        </div>
      )}
    </section>
  );
}
