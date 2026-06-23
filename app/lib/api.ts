import "server-only";

import type { Item, Recommendation, Review, ReviewSort } from "../types";

async function request(path: string, revalidate: number) {
  const baseUrl = process.env.API_BASE_URL;

  if (!baseUrl) {
    throw new Error("API_BASE_URL is missing");
  }

  const response = await fetch(new URL(path, baseUrl), {
    headers: process.env.ADMIN_AUTH
      ? { Authorization: `Bearer ${process.env.ADMIN_AUTH}` }
      : undefined,
    next: { revalidate },
  });

  if (!response.ok) {
    throw new Error(`API request failed: ${response.status}`);
  }

  return response;
}

export async function getProduct(productId: string): Promise<Item> {
  const response = await request(`/api/products/${encodeURIComponent(productId)}`, 60);
  return response.json();
}

export async function getReviews(productId: string, sort: ReviewSort): Promise<Review[]> {
  const query = new URLSearchParams({ sort });
  const response = await request(
    `/api/products/${encodeURIComponent(productId)}/reviews?${query}`,
    60,
  );
  return response.json();
}

export async function getRecommendations(
  productId: string,
  category: string,
): Promise<Recommendation[]> {
  const query = new URLSearchParams({ productId, category });
  const response = await request(`/api/recommendations?${query}`, 300);
  return response.json();
}
