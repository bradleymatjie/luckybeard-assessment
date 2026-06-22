import { RecommendationsSkeleton, ReviewsSkeleton } from "./components/skeletons";

export default function Loading() {
  return (
    <main className="mx-auto max-w-6xl p-8" aria-label="Loading product">
      <div className="grid animate-pulse gap-8 md:grid-cols-2" aria-hidden="true">
        <div className="aspect-square bg-neutral-200" />
        <div className="space-y-4">
          <div className="h-4 w-24 rounded bg-neutral-200" />
          <div className="h-10 w-3/4 rounded bg-neutral-200" />
          <div className="h-4 w-36 rounded bg-neutral-200" />
          <div className="h-8 w-32 rounded bg-neutral-200" />
          <div className="h-12 w-full rounded bg-neutral-200" />
        </div>
      </div>
      <ReviewsSkeleton />
      <RecommendationsSkeleton />
    </main>
  );
}
