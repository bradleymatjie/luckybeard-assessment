import { NextResponse } from "next/server";
import { reviews } from "../../../../lib/mock-data";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const sort = new URL(request.url).searchParams.get("sort") ?? "newest";
  const productReviews = [...(reviews[id] ?? [])];

  if (sort === "highest") {
    productReviews.sort((a, b) => b.rating - a.rating);
  } else if (sort === "lowest") {
    productReviews.sort((a, b) => a.rating - b.rating);
  } else {
    productReviews.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }

  return NextResponse.json(productReviews);
}
