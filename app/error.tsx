"use client";

import { useEffect } from "react";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="mx-auto max-w-6xl p-8">
      <h1 className="text-2xl font-semibold text-red-600">Something went wrong</h1>
      <p className="mt-2">Could not load this product.</p>
      <button type="button" onClick={reset} className="mt-5 bg-black px-5 py-3 text-white">
        Try again
      </button>
    </main>
  );
}
