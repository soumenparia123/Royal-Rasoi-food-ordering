import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { FaCheck, FaMapMarkerAlt, FaTruck, FaCreditCard } from "react-icons/fa";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { placeOrder } from "../services/ordersApi";
import { useToast } from "../context/ToastContext";

const STEPS = ["Address", "Delivery", "Payment"];
const DELIVERY_OPTIONS = [
  { id: "Standard Delivery", label: "Standard Delivery", desc: "35-45 min", fee: 0 },
  { id: "Express Delivery", label: "Express Delivery", desc: "15-20 min", fee: 40 },
  { id: "Pickup", label: "Self Pickup", desc: "Ready in 15 min", fee: -40 },
];
const PAYMENT_METHODS = [
  { id: "COD", label: "Cash on Delivery" },
  { id: "UPI", label: "UPI" },
  { id: "Credit Card", label: "Credit Card" },
  { id: "Debit Card", label: "Debit Card" },
  { id: "Net Banking", label: "Net Banking" },
];

export default function Checkout() {
  const { items, subtotal, discount, deliveryFee, tax, total, clearCart, appliedCoupon } = useCart();
  const { user } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [address, setAddress] = useState({ fullName: user?.name || "", mobile: "", house: "", street: "", city: "", state: "", pin: "", landmark: "" });
  const [deliveryOption, setDeliveryOption] = useState("Standard Delivery");
  const [payment, setPayment] = useState("COD");
  const [cardDetails, setCardDetails] = useState({ number: "", name: "", expiry: "", cvv: "" });
  const [placing, setPlacing] = useState(false);

  if (items.length === 0) return <Navigate to="/cart" replace />;

  const addressValid = address.fullName && address.mobile.length >= 10 && address.house && address.street && address.city && address.state && address.pin.length === 6;

  const handlePlaceOrder = async () => {
    setPlacing(true);
    try {
      const order = await placeOrder({
        userId: user?.id,
        items,
        address,
        deliveryOption,
        paymentMethod: payment,
        couponCode: appliedCoupon?.code,
        subtotal, discount, deliveryFee, tax, total,
      });
      clearCart();
      showToast("Order placed successfully!");
      navigate(`/order-confirmation/${order.id}`);
    } catch (err) {
      showToast(err.message || "Could not place order", "error");
    } finally {
      setPlacing(false);
    }
  };

  return (
    <div className="container-px py-10">
      <h1 className="font-display text-3xl font-semibold text-cream mb-6">Checkout</h1>

      <div className="flex items-center gap-3 mb-8">
        {STEPS.map((s, i) => (
          <div key={s} className="flex items-center gap-3 flex-1">
            <div className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full text-xs font-bold ${i <= step ? "bg-marigold text-ink" : "bg-surface2 text-creamMuted"}`}>
              {i < step ? <FaCheck size={11} /> : i + 1}
            </div>
            <span className={`text-sm font-semibold hidden sm:block ${i <= step ? "text-cream" : "text-creamMuted"}`}>{s}</span>
            {i < STEPS.length - 1 && <div className={`h-0.5 flex-1 ${i < step ? "bg-marigold" : "bg-surface2"}`} />}
          </div>
        ))}
      </div>

      <div className="grid gap-10 lg:grid-cols-[1fr_340px]">
        <div className="card-surface p-6">
          {step === 0 && (
            <div>
              <h2 className="font-display text-xl font-semibold text-cream mb-4 flex items-center gap-2"><FaMapMarkerAlt className="text-marigold" /> Delivery Address</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Full Name" value={address.fullName} onChange={(v) => setAddress({ ...address, fullName: v })} />
                <Field label="Mobile Number" value={address.mobile} onChange={(v) => setAddress({ ...address, mobile: v.replace(/\D/g, "").slice(0, 10) })} />
                <Field label="House / Flat No." value={address.house} onChange={(v) => setAddress({ ...address, house: v })} />
                <Field label="Street" value={address.street} onChange={(v) => setAddress({ ...address, street: v })} />
                <Field label="City" value={address.city} onChange={(v) => setAddress({ ...address, city: v })} />
                <Field label="State" value={address.state} onChange={(v) => setAddress({ ...address, state: v })} />
                <Field label="PIN Code" value={address.pin} onChange={(v) => setAddress({ ...address, pin: v.replace(/\D/g, "").slice(0, 6) })} />
                <Field label="Landmark (optional)" value={address.landmark} onChange={(v) => setAddress({ ...address, landmark: v })} />
              </div>
              <button disabled={!addressValid} onClick={() => setStep(1)} className="btn-primary mt-6 disabled:opacity-40 disabled:cursor-not-allowed">Continue to Delivery</button>
            </div>
          )}

          {step === 1 && (
            <div>
              <h2 className="font-display text-xl font-semibold text-cream mb-4 flex items-center gap-2"><FaTruck className="text-marigold" /> Delivery Option</h2>
              <div className="space-y-3">
                {DELIVERY_OPTIONS.map((opt) => (
                  <label key={opt.id} className={`flex items-center justify-between rounded-xl border p-4 cursor-pointer ${deliveryOption === opt.id ? "border-marigold bg-marigold/10" : "border-cream/10"}`}>
                    <span className="flex items-center gap-3">
                      <input type="radio" checked={deliveryOption === opt.id} onChange={() => setDeliveryOption(opt.id)} className="accent-marigold" />
                      <span>
                        <span className="block font-semibold text-cream">{opt.label}</span>
                        <span className="block text-xs text-creamMuted">{opt.desc}</span>
                      </span>
                    </span>
                    <span className="text-sm font-semibold text-marigold">{opt.fee === 0 ? "" : opt.fee > 0 ? `+₹${opt.fee}` : "Free"}</span>
                  </label>
                ))}
              </div>
              <div className="mt-6 flex gap-3">
                <button onClick={() => setStep(0)} className="btn-outline">Back</button>
                <button onClick={() => setStep(2)} className="btn-primary">Continue to Payment</button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <h2 className="font-display text-xl font-semibold text-cream mb-4 flex items-center gap-2"><FaCreditCard className="text-marigold" /> Payment Method</h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {PAYMENT_METHODS.map((m) => (
                  <label key={m.id} className={`flex items-center gap-3 rounded-xl border p-4 cursor-pointer ${payment === m.id ? "border-marigold bg-marigold/10" : "border-cream/10"}`}>
                    <input type="radio" checked={payment === m.id} onChange={() => setPayment(m.id)} className="accent-marigold" />
                    <span className="text-cream font-medium">{m.label}</span>
                  </label>
                ))}
              </div>

              {(payment === "Credit Card" || payment === "Debit Card") && (
                <div className="grid gap-4 sm:grid-cols-2 mt-5">
                  <Field label="Card Number" value={cardDetails.number} onChange={(v) => setCardDetails({ ...cardDetails, number: v.replace(/\D/g, "").slice(0, 16) })} placeholder="1234 5678 9012 3456" />
                  <Field label="Name on Card" value={cardDetails.name} onChange={(v) => setCardDetails({ ...cardDetails, name: v })} />
                  <Field label="Expiry (MM/YY)" value={cardDetails.expiry} onChange={(v) => setCardDetails({ ...cardDetails, expiry: v })} placeholder="MM/YY" />
                  <Field label="CVV" value={cardDetails.cvv} onChange={(v) => setCardDetails({ ...cardDetails, cvv: v.replace(/\D/g, "").slice(0, 3) })} placeholder="•••" />
                </div>
              )}
              {payment === "UPI" && (
                <div className="mt-5"><Field label="UPI ID" placeholder="yourname@upi" value={cardDetails.upi || ""} onChange={(v) => setCardDetails({ ...cardDetails, upi: v })} /></div>
              )}

              <div className="mt-6 flex gap-3">
                <button onClick={() => setStep(1)} className="btn-outline">Back</button>
                <button onClick={handlePlaceOrder} disabled={placing} className="btn-primary disabled:opacity-60">
                  {placing ? "Placing Order…" : `Place Order — ₹${total}`}
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="card-surface p-5 h-fit space-y-2.5">
          <p className="font-display font-semibold text-cream mb-1">Order Summary</p>
          {items.map((i) => (
            <div key={i.id} className="flex justify-between text-sm text-creamMuted">
              <span>{i.qty} × {i.name}</span>
              <span>₹{i.qty * i.price}</span>
            </div>
          ))}
          <div className="border-t border-cream/10 pt-2.5 space-y-1.5">
            <div className="flex justify-between text-sm"><span className="text-creamMuted">Subtotal</span><span className="text-cream">₹{subtotal}</span></div>
            {discount > 0 && <div className="flex justify-between text-sm"><span className="text-creamMuted">Discount ({appliedCoupon?.code})</span><span className="text-leaf">-₹{discount}</span></div>}
            <div className="flex justify-between text-sm"><span className="text-creamMuted">Delivery</span><span className="text-cream">{deliveryFee === 0 ? "FREE" : `₹${deliveryFee}`}</span></div>
            <div className="flex justify-between text-sm"><span className="text-creamMuted">Tax</span><span className="text-cream">₹{tax}</span></div>
          </div>
          <div className="border-t border-cream/10 pt-2.5 flex justify-between">
            <span className="font-display font-semibold text-cream">Total</span>
            <span className="font-display text-xl font-bold text-marigold">₹{total}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({ label, value, onChange, placeholder }) {
  return (
    <label className="block">
      <span className="text-xs font-semibold text-creamMuted">{label}</span>
      <input value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className="mt-1 w-full rounded-lg bg-surface2 px-3 py-2 text-sm text-cream placeholder:text-creamMuted/60 focus:outline-none focus:ring-1 focus:ring-marigold" />
    </label>
  );
}
