import { RecommendationsSkeleton, ReviewsSkeleton } from "./components/skeletons";

export default function Loading() {
  return (
    <main className="min-h-screen bg-neutral-100 text-neutral-900 dark:bg-[#080808] dark:text-neutral-100" aria-label="Loading product">
      <div className="mx-auto grid max-w-[1440px] gap-6 p-4 lg:grid-cols-[minmax(0,1.55fr)_minmax(340px,0.9fr)] lg:p-7">
        <div className="animate-pulse" aria-hidden="true">
          <div className="aspect-square rounded-md bg-neutral-200 dark:bg-neutral-900" />
          <ReviewsSkeleton />
        </div>
        <div className="animate-pulse space-y-4" aria-hidden="true">
          <div className="h-3 w-24 rounded bg-neutral-200 dark:bg-neutral-800" />
          <div className="h-9 w-3/4 rounded bg-neutral-200 dark:bg-neutral-800" />
          <div className="h-3 w-36 rounded bg-neutral-200 dark:bg-neutral-800" />
          <div className="h-8 w-32 rounded bg-neutral-200 dark:bg-neutral-800" />
          <div className="h-10 w-full rounded bg-neutral-200 dark:bg-neutral-800" />
          <RecommendationsSkeleton />
        </div>
      </div>
    </main>
  );
}
