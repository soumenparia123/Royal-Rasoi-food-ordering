import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { validateCoupon } from "../data/coupons";
import { USE_API } from "../config";
import { apiApplyCoupon } from "../services/api";

const CartContext = createContext(null);
const CART_KEY = "rr_cart";

const TAX_RATE = 0.05;
const DELIVERY_FEE = 40;
const FREE_DELIVERY_THRESHOLD = 499;

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(CART_KEY)) || [];
    } catch {
      return [];
    }
  });
  const [appliedCoupon, setAppliedCoupon] = useState(null);

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
  }, [items]);

  const addItem = (food, qty = 1) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.id === food.id);
      if (existing) {
        return prev.map((i) => (i.id === food.id ? { ...i, qty: i.qty + qty } : i));
      }
      return [...prev, { id: food.id, name: food.name, price: food.discountPrice ?? food.price, image: food.image, qty }];
    });
  };

  const removeItem = (id) => setItems((prev) => prev.filter((i) => i.id !== id));

  const increaseQty = (id) => setItems((prev) => prev.map((i) => (i.id === id ? { ...i, qty: i.qty + 1 } : i)));

  const decreaseQty = (id) =>
    setItems((prev) =>
      prev.flatMap((i) => (i.id === id ? (i.qty <= 1 ? [] : [{ ...i, qty: i.qty - 1 }]) : [i]))
    );

  const clearCart = () => {
    setItems([]);
    setAppliedCoupon(null);
  };

  const applyCoupon = async (code) => {
    if (USE_API) {
      try {
        const res = await apiApplyCoupon(code, subtotal);
        setAppliedCoupon(res.data);
        return { valid: true, amount: res.data.amount };
      } catch (err) {
        return { valid: false, message: err.message };
      }
    }
    const result = validateCoupon(code, subtotal);
    if (result.valid) setAppliedCoupon({ code: result.coupon.code, amount: result.amount, description: result.coupon.description });
    return result;
  };

  const removeCoupon = () => setAppliedCoupon(null);

  const subtotal = useMemo(() => items.reduce((sum, i) => sum + i.price * i.qty, 0), [items]);
  const discount = appliedCoupon?.amount || 0;
  const deliveryFee = subtotal === 0 || subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
  const tax = useMemo(() => Math.round((subtotal - discount) * TAX_RATE), [subtotal, discount]);
  const total = Math.max(0, subtotal - discount) + deliveryFee + tax;
  const itemCount = items.reduce((n, i) => n + i.qty, 0);

  return (
    <CartContext.Provider
      value={{
        items, addItem, removeItem, increaseQty, decreaseQty, clearCart,
        appliedCoupon, applyCoupon, removeCoupon,
        subtotal, discount, deliveryFee, tax, total, itemCount,
        freeDeliveryThreshold: FREE_DELIVERY_THRESHOLD,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
