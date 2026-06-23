"use client";

import Image from "next/image";
import { useProductSelection } from "./product-selection";

export function ProductGallery({ name, images }: { name: string; images: string[] }) {
  const { selectedImage, setSelectedImage } = useProductSelection();

  if (!selectedImage) {
    return <section className="aspect-square rounded-md bg-neutral-200 dark:bg-neutral-900" aria-label="No product image available" />;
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
            <Image src={image} alt="" fill className="object-contain p-2 brightness-0 dark:invert" sizes="64px" />
          </button>
        ))}
      </div>

      <div className="relative order-1 aspect-square overflow-hidden rounded-md border border-neutral-200 bg-[radial-gradient(circle_at_center,#ffffff_0%,#e5e5e5_70%)] sm:order-2 dark:border-neutral-900 dark:bg-[radial-gradient(circle_at_center,#242424_0%,#111_70%)]">
        <Image
          src={selectedImage}
          alt={name}
          fill
          className="object-contain p-[14%] brightness-0 opacity-70 dark:invert dark:opacity-80"
          priority
          sizes="(min-width: 1024px) 58vw, 100vw"
        />
      </div>
    </section>
  );
}
