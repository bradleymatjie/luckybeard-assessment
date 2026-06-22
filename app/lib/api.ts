import "server-only";

import type { Item, Recommendation, Review, ReviewSort } from "../types";

async function  request(path: string, revalidate: number) {
  const baseUrl = process.env.API_BASE_URL;

  if (!baseUrl) {
    throw new Error("API_BASE_URL is missing");
  }

  const response = await fetch(`${baseUrl}${path}`, {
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
  const response = await request(`/api/products/${productId}`, 60);
  return response.json();
}

export async function getReviews(productId: string, sort: ReviewSort): Promise<Review[]> {
  const response = await request(`/api/products/${productId}/reviews?sort=${sort}`, 60);
  return response.json();
}

export async function getRecommendations(
  productId: string,
  category: string,
): Promise<Recommendation[]> {
  const response = await request(
    `/api/recommendations?productId=${productId}&category=${category}`,
    300,
  );
  return response.json();
}
