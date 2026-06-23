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
    <main className="grid min-h-screen place-items-center bg-neutral-100 p-8 text-neutral-900 dark:bg-[#080808] dark:text-neutral-100">
      <div className="rounded-md border border-neutral-200 bg-white p-8 text-center dark:border-neutral-800 dark:bg-[#141414]">
        <h1 className="text-2xl font-semibold text-neutral-950 dark:text-white">Something went wrong</h1>
        <p className="mt-2 text-sm text-neutral-400">Could not load this product.</p>
        <button type="button" onClick={reset} className="mt-5 rounded-sm bg-neutral-950 px-5 py-3 font-semibold text-white dark:bg-white dark:text-black">
          Try again
        </button>
      </div>
    </main>
  );
}
