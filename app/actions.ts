"use server";

const coupons: Record<string, number> = {
  WELCOME10: 0.1,
  SAVE20: 0.2,
};

export async function validateCoupon(code: string) {
  const normalizedCode = code.trim().toUpperCase();

  if (!normalizedCode) {
    return { discount: 0, message: "Enter a coupon code" };
  }

  const discount = coupons[normalizedCode];

  if (discount === undefined) {
    return { discount: 0, message: "Invalid coupon" };
  }

  return { discount, message: "Coupon applied" };
}
