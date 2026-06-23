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
    <main className="mx-auto max-w-6xl p-8">
      <ProductSelectionProvider initialImage={product.images[0] ?? ""}>
        <div className="grid gap-8 md:grid-cols-2">
          <ProductGallery name={product.name} images={product.images} />
          <div>
            <ProductInformation product={product} />
            <ProductPurchase product={product} />
          </div>
        </div>
      </ProductSelectionProvider>

      <ProductTabs product={product} activeTab={activeTab} sort={sort} />

      <Suspense fallback={<RecommendationsSkeleton />}>
        <Recommendations product={product} />
      </Suspense>

      <RecentlyViewed product={product} />
    </main>
  );
}
