import { NextResponse } from "next/server";
import { products } from "../../../lib/mock-data";

export function GET(request: Request) {
  const searchParams = new URL(request.url).searchParams;
  const postcode = searchParams.get("postcode")?.trim();
  const productId = searchParams.get("productId");

  if (!postcode) {
    return NextResponse.json({ message: "Postcode is required" }, { status: 400 });
  }

  if (!products.some((product) => product.id === productId)) {
    return NextResponse.json({ message: "Product not found" }, { status: 404 });
  }

  const days = postcode.length % 2 === 0 ? 2 : 3;
  return NextResponse.json({ days });
}
