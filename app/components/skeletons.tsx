function SkeletonCards({ count }: { count: number }) {
  return (
    <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3" aria-hidden="true">
      {Array.from({ length: count }, (_, index) => (
        <div key={index} className="animate-pulse">
          <div className="aspect-square bg-neutral-200 dark:bg-neutral-900" />
          <div className="mt-3 h-3 w-2/3 rounded bg-neutral-200 dark:bg-neutral-800" />
          <div className="mt-2 h-3 w-1/3 rounded bg-neutral-200 dark:bg-neutral-800" />
        </div>
      ))}
    </div>
  );
}

export function ReviewsSkeleton() {
  return (
    <section className="p-6" aria-label="Loading reviews">
      <h2 className="text-base font-semibold">Reviews</h2>
      <div className="mt-5 animate-pulse space-y-3 border-t border-neutral-200 pt-5 dark:border-neutral-800">
        <div className="h-3 w-32 rounded bg-neutral-200 dark:bg-neutral-800" />
        <div className="h-3 w-full rounded bg-neutral-200 dark:bg-neutral-800" />
        <div className="h-3 w-3/4 rounded bg-neutral-200 dark:bg-neutral-800" />
      </div>
    </section>
  );
}

export function RecommendationsSkeleton() {
  return (
    <section className="mt-10" aria-label="Loading recommendations">
      <h2 className="text-sm font-semibold">You may also like</h2>
      <SkeletonCards count={3} />
    </section>
  );
}
