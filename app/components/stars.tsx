export function Stars({ rating }: { rating: number }) {
  const rounded = Math.max(0, Math.min(5, Math.round(rating)));

  return (
    <span aria-label={`${rating} out of 5 stars`} className="tracking-wide text-amber-500">
      {"★".repeat(rounded)}{"☆".repeat(5 - rounded)}
    </span>
  );
}
