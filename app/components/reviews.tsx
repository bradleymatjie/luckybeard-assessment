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
      <section className="mt-12">
        <h2 className="text-2xl font-semibold">Reviews</h2>
        <p className="mt-3">Could not load reviews.</p>
      </section>
    );
  }

  return (
    <section className="mt-12">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-2xl font-semibold">Reviews</h2>
        <nav aria-label="Sort reviews" className="flex gap-3 text-sm">
          {(["newest", "highest", "lowest"] as const).map((option) => (
            <Link
              key={option}
              href={{ pathname: "/", query: { productId, tab: "reviews", sort: option } }}
              scroll={false}
              className={option === sort ? "font-semibold underline" : "underline"}
            >
              {option === "newest" ? "Newest" : option === "highest" ? "Highest rated" : "Lowest rated"}
            </Link>
          ))}
        </nav>
      </div>
      {reviews.length ? reviews.map((review) => (
        <article key={review.id} className="mt-5 border-t pt-5">
          <h3 className="font-semibold">{review.author}</h3>
          <Stars rating={review.rating} />
          <p className="mt-2">{review.body}</p>
          <time className="text-sm text-neutral-500" dateTime={review.createdAt}>{review.createdAt}</time>
        </article>
      )) : <p className="mt-3">No reviews yet.</p>}
    </section>
  );
}
