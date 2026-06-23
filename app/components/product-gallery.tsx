"use client";

import Image from "next/image";
import { useProductSelection } from "./product-selection";

export function ProductGallery({ name, images }: { name: string; images: string[] }) {
  const { selectedImage, setSelectedImage } = useProductSelection();

  if (!selectedImage) {
    return <section className="aspect-square bg-neutral-100" aria-label="No product image available" />;
  }

  return (
    <section>
      <div className="relative aspect-square overflow-hidden bg-neutral-100">
        <Image src={selectedImage} alt={name} fill className="object-contain" priority sizes="(min-width: 768px) 50vw, 100vw" />
      </div>
      <div className="mt-4 flex gap-2 overflow-x-auto">
        {images.map((image, index) => (
          <button
            type="button"
            key={image}
            onClick={() => setSelectedImage(image)}
            className={`relative size-20 shrink-0 overflow-hidden ${image === selectedImage ? "ring-2 ring-black" : "ring-1 ring-neutral-300"}`}
            aria-label={`View ${name} image ${index + 1}`}
          >
            <Image src={image} alt="" fill className="object-cover" sizes="80px" />
          </button>
        ))}
      </div>
    </section>
  );
}
