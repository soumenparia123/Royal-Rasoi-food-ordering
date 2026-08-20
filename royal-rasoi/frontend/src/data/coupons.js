export const coupons = [
  { code: "FIRST50", discountType: "percent", discount: 50, maxDiscount: 150, minOrder: 199, expiry: "2026-12-31", description: "50% OFF on your first order" },
  { code: "BIRYANI100", discountType: "flat", discount: 100, minOrder: 399, expiry: "2026-11-30", description: "₹100 OFF on biryani orders", category: "biryani" },
  { code: "PIZZA20", discountType: "percent", discount: 20, maxDiscount: 120, minOrder: 299, expiry: "2026-10-31", description: "20% OFF on pizza orders", category: "pizza" },
  { code: "SAVE200", discountType: "flat", discount: 200, minOrder: 999, expiry: "2026-12-15", description: "₹200 OFF on orders above ₹999" },
];

export const validateCoupon = (code, subtotal) => {
  const c = coupons.find((x) => x.code.toLowerCase() === String(code).trim().toLowerCase());
  if (!c) return { valid: false, message: "Invalid coupon code" };
  if (subtotal < c.minOrder) return { valid: false, message: `Minimum order of ₹${c.minOrder} required` };
  const amount = c.discountType === "flat" ? c.discount : Math.min((subtotal * c.discount) / 100, c.maxDiscount || Infinity);
  return { valid: true, coupon: c, amount: Math.round(amount) };
};
