import { Suspense } from "react";
import { ProductGallery } from "./components/product-gallery";
import { ProductInformation } from "./components/product-information";
import { ProductPurchase } from "./components/product-purchase";
import { RecentlyViewed } from "./components/recently-viewed";
import { Recommendations } from "./components/recommendations";
import { RecommendationsSkeleton, ReviewsSkeleton } from "./components/skeletons";
import { Reviews } from "./components/reviews";
import { getProduct } from "./lib/api";

type PageProps = {
  searchParams: Promise<{
    productId?: string;
    sort?: string;
  }>;
};

export default async function ProductPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const productId = params.productId ?? "1";
  const sort = params.sort === "highest" || params.sort === "lowest" ? params.sort : "newest";

  const product = await getProduct(productId);

  return (
    <main className="mx-auto max-w-6xl p-8">
      <div className="grid gap-8 md:grid-cols-2">
        <ProductGallery name={product.name} images={product.images} />
        <div>
          <ProductInformation product={product} />
          <ProductPurchase product={product} />
        </div>
      </div>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold">Description</h2>
        <p className="mt-3 leading-7">{product.description}</p>
      </section>

      <Suspense fallback={<ReviewsSkeleton />}>
        <Reviews productId={product.id} sort={sort} />
      </Suspense>

      <Suspense fallback={<RecommendationsSkeleton />}>
        <Recommendations product={product} />
      </Suspense>

      <RecentlyViewed product={product} />
    </main>
  );
}
