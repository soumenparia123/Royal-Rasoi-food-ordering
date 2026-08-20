import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaMinus, FaPlus, FaTrash, FaTag } from "react-icons/fa";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { useToast } from "../context/ToastContext";
import { FALLBACK_IMAGE } from "../data/categories";

export default function Cart() {
  const { items, increaseQty, decreaseQty, removeItem, subtotal, discount, deliveryFee, tax, total, appliedCoupon, applyCoupon, removeCoupon, freeDeliveryThreshold } = useCart();
  const { toggleWishlist } = useWishlist();
  const { showToast } = useToast();
  const [code, setCode] = useState("");
  const navigate = useNavigate();

  const handleApply = async (e) => {
    e.preventDefault();
    const result = await applyCoupon(code);
    if (result.valid) showToast(`Coupon applied — you saved ₹${result.amount}`);
    else showToast(result.message, "error");
  };

  if (items.length === 0) {
    return (
      <div className="container-px py-24 text-center">
        <h1 className="font-display text-2xl font-semibold text-cream mb-2">Your cart is empty</h1>
        <p className="text-creamMuted mb-6">Looks like you haven't added anything yet.</p>
        <Link to="/menu" className="btn-primary">Browse Menu</Link>
      </div>
    );
  }

  return (
    <div className="container-px py-10">
      <h1 className="font-display text-3xl font-semibold text-cream mb-8">Your Cart</h1>
      <div className="grid gap-10 lg:grid-cols-[1fr_360px]">
        <div className="space-y-4">
          {items.map((item) => (
            <div key={item.id} className="card-surface flex items-center gap-4 p-4">
              <img src={item.image || FALLBACK_IMAGE} onError={(e) => (e.currentTarget.src = FALLBACK_IMAGE)} alt={item.name} className="h-20 w-20 rounded-lg object-cover flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-cream truncate">{item.name}</p>
                <p className="text-marigold font-bold mt-1">₹{item.price}</p>
              </div>
              <div className="flex items-center gap-2 rounded-full bg-surface2 px-2 py-1">
                <button onClick={() => decreaseQty(item.id)} className="h-6 w-6 flex items-center justify-center text-cream"><FaMinus size={10} /></button>
                <span className="w-5 text-center text-sm font-semibold text-cream">{item.qty}</span>
                <button onClick={() => increaseQty(item.id)} className="h-6 w-6 flex items-center justify-center text-cream"><FaPlus size={10} /></button>
              </div>
              <div className="flex flex-col items-center gap-2 text-creamMuted">
                <button onClick={() => { toggleWishlist(item); showToast("Moved to wishlist"); }} title="Move to wishlist" className="hover:text-marigold text-xs">♡</button>
                <button onClick={() => removeItem(item.id)} title="Remove" className="hover:text-maroonLight"><FaTrash size={13} /></button>
              </div>
            </div>
          ))}
          <Link to="/menu" className="inline-block text-sm font-semibold text-marigold hover:underline">&larr; Continue Shopping</Link>
        </div>

        <div className="space-y-5">
          <div className="card-surface p-5">
            <p className="font-display font-semibold text-cream mb-3">Apply Coupon</p>
            {appliedCoupon ? (
              <div className="flex items-center justify-between rounded-lg bg-leaf/20 border border-leaf px-3 py-2 text-sm">
                <span className="text-cream flex items-center gap-1.5"><FaTag className="text-leaf" /> {appliedCoupon.code} applied</span>
                <button onClick={removeCoupon} className="text-xs text-maroonLight font-semibold">Remove</button>
              </div>
            ) : (
              <form onSubmit={handleApply} className="flex gap-2">
                <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="Enter coupon code" className="flex-1 rounded-lg bg-surface2 px-3 py-2 text-sm text-cream placeholder:text-creamMuted focus:outline-none" />
                <button className="btn-primary !px-4 !py-2 text-xs" type="submit">Apply</button>
              </form>
            )}
            <Link to="/offers" className="text-xs text-marigold hover:underline mt-2 inline-block">View all offers &rarr;</Link>
          </div>

          <div className="card-surface p-5 space-y-2.5">
            <p className="font-display font-semibold text-cream mb-1">Order Summary</p>
            <Row label="Subtotal" value={subtotal} />
            {discount > 0 && <Row label="Coupon Discount" value={-discount} accent="text-leaf" />}
            <Row label="Delivery Fee" value={deliveryFee} free={deliveryFee === 0} />
            <Row label="Tax (5%)" value={tax} />
            {deliveryFee > 0 && <p className="text-xs text-creamMuted">Add ₹{freeDeliveryThreshold - subtotal > 0 ? freeDeliveryThreshold - subtotal : 0} more for free delivery</p>}
            <div className="border-t border-cream/10 pt-2.5 flex items-center justify-between">
              <span className="font-display font-semibold text-cream">Grand Total</span>
              <span className="font-display text-xl font-bold text-marigold">₹{total}</span>
            </div>
            <button onClick={() => navigate("/checkout")} className="btn-primary w-full mt-2">Proceed to Checkout</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Row({ label, value, accent = "text-cream", free = false }) {
  return (
    <div className="flex items-center justify-between text-sm">
      <span className="text-creamMuted">{label}</span>
      <span className={accent}>{free ? "FREE" : `${value < 0 ? "-" : ""}₹${Math.abs(value)}`}</span>
    </div>
  );
}
