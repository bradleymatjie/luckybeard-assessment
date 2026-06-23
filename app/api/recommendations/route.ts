import { NextResponse } from "next/server";
import { products } from "../../lib/mock-data";

export function GET(request: Request) {
  const searchParams = new URL(request.url).searchParams;
  const productId = searchParams.get("productId");
  const category = searchParams.get("category");

  const recommendations = products
    .filter((product) => product.id !== productId && (!category || product.category === category))
    .slice(0, 4)
    .map((product) => ({
      id: product.id,
      name: product.name,
      price: product.salePrice ?? product.price,
      image: product.images[0],
    }));

  return NextResponse.json(recommendations);
}
