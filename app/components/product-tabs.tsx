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
    <section className="mt-6 overflow-hidden rounded-md border border-neutral-200 bg-white shadow-sm dark:border-neutral-800 dark:bg-[linear-gradient(135deg,#171717,#0d0d0d)] dark:shadow-none">
      <nav aria-label="Product information" className="flex gap-6 border-b border-neutral-200 px-5 dark:border-neutral-800">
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
            scroll={false}
            aria-current={activeTab === tab.value ? "page" : undefined}
            className={`border-b-2 px-1 py-4 text-sm transition ${
              activeTab === tab.value
                ? "border-neutral-900 font-semibold text-neutral-950 dark:border-neutral-100 dark:text-white"
                : "border-transparent text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-200"
            }`}
          >
            {tab.label}
          </Link>
        ))}
      </nav>

      {activeTab === "description" && (
        <div className="p-6">
          <h2 className="text-base font-semibold text-neutral-950 dark:text-white">Description</h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-neutral-700 dark:text-neutral-300">{product.description}</p>
        </div>
      )}

      {activeTab === "reviews" && (
        <Suspense fallback={<ReviewsSkeleton />}>
          <Reviews productId={product.id} sort={sort} />
        </Suspense>
      )}

      {activeTab === "delivery" && (
        <div className="p-6">
          <h2 className="text-base font-semibold text-neutral-950 dark:text-white">Delivery and returns</h2>
          <p className="mt-3 text-sm text-neutral-700 dark:text-neutral-300">
            Delivery estimates are calculated using stock availability and your postcode.
          </p>
        </div>
      )}
    </section>
  );
}
