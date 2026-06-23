"use client";

import { useMemo, useState, useTransition } from "react";
import { validateCoupon } from "../actions";
import type { CartItem, Item } from "../types";
import { useProductSelection } from "./product-selection";

function readCart(): CartItem[] {
  try {
    return JSON.parse(localStorage.getItem("cart") ?? "[]") as CartItem[];
  } catch {
    return [];
  }
}

export function ProductPurchase({ product }: { product: Item }) {
  const [quantity, setQuantity] = useState(1);
  const [couponCode, setCouponCode] = useState("");
  const [discount, setDiscount] = useState(0);
  const [couponMessage, setCouponMessage] = useState("");
  const [isApplyingCoupon, startCouponTransition] = useTransition();
  const [postcode, setPostcode] = useState("");
  const [deliveryMessage, setDeliveryMessage] = useState("");
  const [checkingDelivery, setCheckingDelivery] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const { selectedImage } = useProductSelection();

  const finalPrice = useMemo(() => {
    const unitPrice = product.salePrice ?? product.price;
    return unitPrice * quantity * (1 - discount);
  }, [discount, product.price, product.salePrice, quantity]);

  function applyCoupon() {
    startCouponTransition(async () => {
      try {
        const result = await validateCoupon(couponCode);
        setDiscount(result.discount);
        setCouponMessage(result.message);
      } catch {
        setDiscount(0);
        setCouponMessage("Could not apply coupon. Please try again.");
      }
    });
  }

  function addToCart() {
    const cart = readCart();
    const item: CartItem = {
      productId: product.id,
      quantity,
      selectedImage,
    };
    localStorage.setItem("cart", JSON.stringify([...cart, item]));
    setStatusMessage("Added to cart");
  }

  async function checkDelivery() {
    if (!postcode.trim()) {
      setDeliveryMessage("Enter a postcode");
      return;
    }

    setCheckingDelivery(true);
    setDeliveryMessage("");

    try {
      const query = new URLSearchParams({ postcode: postcode.trim(), productId: product.id });
      const response = await fetch(`/api/delivery/estimate?${query}`);
      const data = (await response.json()) as { days?: number; message?: string };
      if (!response.ok) throw new Error(data.message);
      setDeliveryMessage(`Delivery available in ${data.days} days`);
    } catch {
      setDeliveryMessage("Could not check delivery right now");
    } finally {
      setCheckingDelivery(false);
    }
  }

  async function toggleWishlist() {
    const nextValue = !isWishlisted;
    setIsWishlisted(nextValue);

    try {
      const response = await fetch("/api/wishlist", {
        method: nextValue ? "POST" : "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId: product.id }),
      });
      if (!response.ok) throw new Error();
    } catch {
      setIsWishlisted(!nextValue);
      setStatusMessage("Wishlist request failed");
    }
  }

  return (
    <section className="mt-8 space-y-5">
      <label className="block">
        <span className="block text-sm font-medium">Quantity</span>
        <input
          type="number"
          value={quantity}
          min={1}
          max={Math.max(1, product.stock)}
          onChange={(event) => setQuantity(Math.max(1, Number(event.target.value) || 1))}
          className="mt-1 w-24 border p-2"
        />
      </label>

      <div>
        <label htmlFor="coupon" className="block text-sm font-medium">Coupon</label>
        <div className="mt-1 flex gap-2">
          <input id="coupon" value={couponCode} onChange={(event) => setCouponCode(event.target.value)} placeholder="Enter coupon" className="border p-2" />
          <button type="button" onClick={applyCoupon} disabled={isApplyingCoupon} className="border px-4 py-2 disabled:opacity-50">
            {isApplyingCoupon ? "Applying…" : "Apply"}
          </button>
        </div>
        <p aria-live="polite" className="mt-1 text-sm">{couponMessage}</p>
      </div>

      <div>
        <label htmlFor="postcode" className="block text-sm font-medium">Check delivery</label>
        <div className="mt-1 flex gap-2">
          <input id="postcode" value={postcode} onChange={(event) => setPostcode(event.target.value)} placeholder="Postcode" className="border p-2" />
          <button type="button" onClick={checkDelivery} disabled={checkingDelivery} className="border px-4 py-2 disabled:opacity-50">
            {checkingDelivery ? "Checking…" : "Check"}
          </button>
        </div>
        <p aria-live="polite" className="mt-1 text-sm">{deliveryMessage}</p>
      </div>

      <p className="text-xl font-semibold">Total: {product.currency} {finalPrice.toFixed(2)}</p>
      <div className="flex flex-wrap gap-2">
        <button type="button" disabled={product.stock === 0} onClick={addToCart} className="bg-black px-5 py-3 text-white disabled:opacity-50">Add to cart</button>
        <button type="button" onClick={toggleWishlist} className="border px-5 py-3">{isWishlisted ? "Remove from wishlist" : "Add to wishlist"}</button>
      </div>
      <p aria-live="polite" className="text-sm">{statusMessage}</p>
    </section>
  );
}
