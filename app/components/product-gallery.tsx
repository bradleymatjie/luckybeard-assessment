"use client";

import Image from "next/image";
import { useProductSelection } from "./product-selection";

export function ProductGallery({ name, images }: { name: string; images: string[] }) {
  const { selectedImage, setSelectedImage } = useProductSelection();

  if (!selectedImage) {
    return <section className="aspect-square rounded-3xl border border-neutral-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:shadow-none" aria-label="No product image available" />;
  }

  return (
    <section className="grid gap-3 sm:grid-cols-[68px_minmax(0,1fr)]">
      <div className="order-2 flex gap-3 overflow-x-auto sm:order-1 sm:flex-col sm:overflow-visible">
        {images.map((image, index) => (
          <button
            type="button"
            key={image}
            onClick={() => setSelectedImage(image)}
            className={`relative aspect-square w-16 shrink-0 overflow-hidden rounded border bg-white transition dark:bg-[#171717] ${
              image === selectedImage
                ? "border-neutral-900 dark:border-neutral-200"
                : "border-neutral-300 opacity-60 hover:opacity-100 dark:border-neutral-800"
            }`}
            aria-label={`View ${name} image ${index + 1}`}
          >
            <Image src={image} alt="" fill className="object-cover" sizes="64px" />
          </button>
        ))}
      </div>

      <div className="relative order-1 aspect-square overflow-hidden rounded-3xl border border-neutral-200 bg-white shadow-sm sm:order-2 dark:border-zinc-800 dark:bg-zinc-950 dark:shadow-none">
        <Image
          src={selectedImage}
          alt={name}
          fill
          className="object-contain p-[6%]"
          priority
          sizes="(min-width: 1024px) 58vw, 100vw"
        />
      </div>
    </section>
  );
}
