"use client";

import { createContext, useContext, useState } from "react";

type ProductSelection = {
  selectedImage: string;
  setSelectedImage: (image: string) => void;
};

const ProductSelectionContext = createContext<ProductSelection | null>(null);

export function ProductSelectionProvider({
  initialImage,
  children,
}: {
  initialImage: string;
  children: React.ReactNode;
}) {
  const [selectedImage, setSelectedImage] = useState(initialImage);

  return (
    <ProductSelectionContext.Provider value={{ selectedImage, setSelectedImage }}>
      {children}
    </ProductSelectionContext.Provider>
  );
}

export function useProductSelection() {
  const selection = useContext(ProductSelectionContext);

  if (!selection) {
    throw new Error("useProductSelection must be used inside ProductSelectionProvider");
  }

  return selection;
}
