"use client";

import { useMemo, useState, useTransition } from "react";
import { validateCoupon } from "../actions";
import { saveCartItem } from "../lib/cart";
import type { Item } from "../types";
import { useProductSelection } from "./product-selection";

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
    const unitPrice = (product.salePrice ?? product.price) * (1 - discount);

    saveCartItem({
      productId: product.id,
      name: product.name,
      price: unitPrice,
      currency: product.currency,
      quantity,
      selectedImage,
    });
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
    <section className="mt-6 space-y-4 text-sm">
      <label className="block max-w-32">
        <span className="mb-1 block text-xs text-neutral-600 dark:text-neutral-300">Quantity</span>
        <input
          type="number"
          value={quantity}
          min={1}
          max={Math.max(1, product.stock)}
          onChange={(event) => setQuantity(Math.max(1, Number(event.target.value) || 1))}
          className="h-10 w-full rounded-sm border border-neutral-300 bg-white px-3 text-neutral-950 outline-none focus:border-neutral-700 dark:border-neutral-600 dark:bg-[#111] dark:text-white dark:focus:border-neutral-300"
        />
      </label>

      <div>
        <label htmlFor="coupon" className="mb-1 block text-xs text-neutral-600 dark:text-neutral-300">Coupon</label>
        <div className="flex gap-2">
          <input
            id="coupon"
            value={couponCode}
            onChange={(event) => setCouponCode(event.target.value)}
            placeholder="Enter coupon"
            className="h-10 min-w-0 flex-1 rounded-sm border border-neutral-300 bg-white px-3 text-neutral-950 outline-none placeholder:text-neutral-400 focus:border-neutral-700 dark:border-neutral-600 dark:bg-[#111] dark:text-white dark:placeholder:text-neutral-600 dark:focus:border-neutral-300"
          />
          <button type="button" onClick={applyCoupon} disabled={isApplyingCoupon} className="h-10 rounded-sm border border-neutral-400 px-5 text-xs font-medium transition hover:bg-neutral-200 disabled:opacity-50 dark:border-neutral-500 dark:hover:bg-neutral-800">
            {isApplyingCoupon ? "Applying…" : "Apply"}
          </button>
        </div>
        <p aria-live="polite" className="mt-1 min-h-4 text-xs text-neutral-400">{couponMessage}</p>
      </div>

      <div>
        <label htmlFor="postcode" className="mb-1 block text-xs text-neutral-600 dark:text-neutral-300">Check delivery</label>
        <div className="flex gap-2">
          <input
            id="postcode"
            value={postcode}
            onChange={(event) => setPostcode(event.target.value)}
            placeholder="Postcode"
            className="h-10 min-w-0 flex-1 rounded-sm border border-neutral-300 bg-white px-3 text-neutral-950 outline-none placeholder:text-neutral-400 focus:border-neutral-700 dark:border-neutral-600 dark:bg-[#111] dark:text-white dark:placeholder:text-neutral-600 dark:focus:border-neutral-300"
          />
          <button type="button" onClick={checkDelivery} disabled={checkingDelivery} className="h-10 rounded-sm border border-neutral-400 px-5 text-xs font-medium transition hover:bg-neutral-200 disabled:opacity-50 dark:border-neutral-500 dark:hover:bg-neutral-800">
            {checkingDelivery ? "Checking…" : "Check"}
          </button>
        </div>
        <p aria-live="polite" className="mt-1 min-h-4 text-xs text-neutral-400">{deliveryMessage}</p>
      </div>

      <p className="text-xl font-bold text-neutral-950 dark:text-white">Total: {product.currency} {finalPrice.toFixed(2)}</p>
      <div className="grid gap-3 sm:grid-cols-2">
        <button type="button" disabled={product.stock === 0} onClick={addToCart} className="h-11 rounded-sm bg-neutral-950 px-5 font-semibold text-white transition hover:bg-black disabled:opacity-50 dark:bg-neutral-100 dark:text-black dark:hover:bg-white">Add to cart</button>
        <button type="button" onClick={toggleWishlist} className="h-11 rounded-sm border border-neutral-400 px-5 font-medium transition hover:bg-neutral-200 dark:border-neutral-500 dark:hover:bg-neutral-800">{isWishlisted ? "Remove from wishlist" : "Add to wishlist"}</button>
      </div>
      <p aria-live="polite" className="min-h-4 text-xs text-neutral-400">{statusMessage}</p>
    </section>
  );
}
