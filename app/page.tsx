import { Suspense } from "react";
import { ProductGallery } from "./components/product-gallery";
import { ProductInformation } from "./components/product-information";
import { ProductPurchase } from "./components/product-purchase";
import { ProductSelectionProvider } from "./components/product-selection";
import { ProductTabs } from "./components/product-tabs";
import { RecentlyViewed } from "./components/recently-viewed";
import { Recommendations } from "./components/recommendations";
import { RecommendationsSkeleton } from "./components/skeletons";
import { getProduct } from "./lib/api";

type PageProps = {
  searchParams: Promise<{
    productId?: string;
    sort?: string;
    tab?: string;
  }>;
};

export default async function ProductPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const productId = params.productId ?? "1";
  const sort = params.sort === "highest" || params.sort === "lowest" ? params.sort : "newest";
  const activeTab = params.tab === "reviews" || params.tab === "delivery"
    ? params.tab
    : "description";

  const product = await getProduct(productId);

  return (
    <main className="min-h-screen bg-neutral-100 text-neutral-900 transition-colors dark:bg-[#080808] dark:text-neutral-100">
      <ProductSelectionProvider key={product.id} initialImage={product.images[0] ?? ""}>
        <div className="mx-auto grid max-w-[1440px] gap-6 p-4 lg:grid-cols-[minmax(0,1.55fr)_minmax(340px,0.9fr)] lg:p-7">
          <div className="min-w-0">
            <ProductGallery name={product.name} images={product.images} />
            <ProductTabs product={product} activeTab={activeTab} sort={sort} />
          </div>

          <aside className="min-w-0 lg:pl-2">
            <ProductInformation product={product} />
            <ProductPurchase product={product} />

            <Suspense fallback={<RecommendationsSkeleton />}>
              <Recommendations product={product} />
            </Suspense>
          </aside>

          <RecentlyViewed product={product} />
        </div>
      </ProductSelectionProvider>
    </main>
  );
}
