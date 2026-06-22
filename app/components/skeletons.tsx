function SkeletonCards({ count }: { count: number }) {
  return (
    <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" aria-hidden="true">
      {Array.from({ length: count }, (_, index) => (
        <div key={index} className="animate-pulse">
          <div className="aspect-square bg-neutral-200" />
          <div className="mt-3 h-4 w-2/3 rounded bg-neutral-200" />
          <div className="mt-2 h-4 w-1/3 rounded bg-neutral-200" />
        </div>
      ))}
    </div>
  );
}

export function ReviewsSkeleton() {
  return (
    <section className="mt-12" aria-label="Loading reviews">
      <h2 className="text-2xl font-semibold">Reviews</h2>
      <div className="mt-5 animate-pulse space-y-3 border-t pt-5">
        <div className="h-4 w-32 rounded bg-neutral-200" />
        <div className="h-4 w-full rounded bg-neutral-200" />
        <div className="h-4 w-3/4 rounded bg-neutral-200" />
      </div>
    </section>
  );
}

export function RecommendationsSkeleton() {
  return (
    <section className="mt-12" aria-label="Loading recommendations">
      <h2 className="text-2xl font-semibold">You may also like</h2>
      <SkeletonCards count={4} />
    </section>
  );
}
