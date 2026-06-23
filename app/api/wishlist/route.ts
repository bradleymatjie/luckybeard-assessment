import { NextResponse } from "next/server";
import { products } from "../../lib/mock-data";

async function getProductId(request: Request) {
  const body = (await request.json()) as { productId?: string };
  return body.productId;
}

export async function POST(request: Request) {
  const productId = await getProductId(request);

  if (!products.some((product) => product.id === productId)) {
    return NextResponse.json({ message: "Product not found" }, { status: 404 });
  }

  return NextResponse.json({ productId, wishlisted: true });
}

export async function DELETE(request: Request) {
  const productId = await getProductId(request);

  if (!productId) {
    return NextResponse.json({ message: "Product ID is required" }, { status: 400 });
  }

  return NextResponse.json({ productId, wishlisted: false });
}
