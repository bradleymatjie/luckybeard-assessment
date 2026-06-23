import Link from "next/link";
import { getReviews } from "../lib/api";
import type { ReviewSort } from "../types";
import { Stars } from "./stars";

export async function Reviews({ productId, sort }: { productId: string; sort: ReviewSort }) {
  let reviews;

  try {
    reviews = await getReviews(productId, sort);
  } catch {
    return (
      <section className="p-6">
        <h2 className="text-base font-semibold">Reviews</h2>
        <p className="mt-3 text-sm text-neutral-400">Could not load reviews.</p>
      </section>
    );
  }

  return (
    <section className="p-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs text-neutral-500">Customer reviews</p>
          <h2 className="mt-1 text-3xl font-bold text-neutral-950 dark:text-white">Reviews</h2>
        </div>
        <nav aria-label="Sort reviews" className="flex flex-wrap gap-2 text-xs">
          {(["newest", "highest", "lowest"] as const).map((option) => (
            <Link
              key={option}
              href={{ pathname: "/", query: { productId, tab: "reviews", sort: option } }}
              scroll={false}
              className={`rounded-sm border px-3 py-2 transition ${
                option === sort
                  ? "border-neutral-400 bg-neutral-200 text-neutral-950 dark:bg-neutral-800 dark:text-white"
                  : "border-neutral-300 text-neutral-500 hover:text-neutral-950 dark:border-neutral-800 dark:hover:text-white"
              }`}
            >
              {option === "newest" ? "Newest" : option === "highest" ? "Highest rated" : "Lowest rated"}
            </Link>
          ))}
        </nav>
      </div>
      {reviews.length ? (
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {reviews.map((review) => (
            <article key={review.id} className="border-t border-neutral-200 pt-4 dark:border-neutral-800">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-neutral-950 dark:text-white">{review.author}</h3>
                <time className="text-[11px] text-neutral-600" dateTime={review.createdAt}>{review.createdAt}</time>
              </div>
              <div className="mt-2 text-xs"><Stars rating={review.rating} /></div>
              <p className="mt-4 text-sm leading-6 text-neutral-700 dark:text-neutral-300">{review.body}</p>
            </article>
          ))}
        </div>
      ) : <p className="mt-4 text-sm text-neutral-400">No reviews yet.</p>}
    </section>
  );
}
