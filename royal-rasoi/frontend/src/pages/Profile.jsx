import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaUser, FaBoxOpen, FaHeart, FaMapMarkerAlt, FaStar, FaTag, FaCog, FaSignOutAlt } from "react-icons/fa";
import { useAuth } from "../context/AuthContext";
import { useWishlist } from "../context/WishlistContext";
import { useToast } from "../context/ToastContext";
import { fetchOrders } from "../services/ordersApi";
import { coupons } from "../data/coupons";

const TABS = [
  { id: "info", label: "Personal Information", icon: FaUser },
  { id: "orders", label: "My Orders", icon: FaBoxOpen },
  { id: "wishlist", label: "Wishlist", icon: FaHeart },
  { id: "addresses", label: "Saved Addresses", icon: FaMapMarkerAlt },
  { id: "coupons", label: "Coupons", icon: FaTag },
  { id: "settings", label: "Account Settings", icon: FaCog },
];

export default function Profile() {
  const { user, logout, updateProfile } = useAuth();
  const { wishlist } = useWishlist();
  const { showToast } = useToast();
  const [tab, setTab] = useState("info");
  const [form, setForm] = useState({ name: user?.name || "", phone: user?.phone || "" });
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    if (tab !== "orders") return;
    let active = true;
    fetchOrders(user?.id).then((data) => { if (active) setOrders(data); });
    return () => { active = false; };
  }, [tab, user?.id]);

  const save = (e) => {
    e.preventDefault();
    updateProfile(form);
    showToast("Profile updated");
  };

  return (
    <div className="container-px py-10">
      <h1 className="font-display text-3xl font-semibold text-cream mb-8">My Account</h1>
      <div className="grid gap-8 lg:grid-cols-[240px_1fr]">
        <aside className="card-surface p-3 h-fit">
          {TABS.map((t) => (
            <button key={t.id} onClick={() => setTab(t.id)} className={`w-full flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-left ${tab === t.id ? "bg-marigold text-ink" : "text-creamMuted hover:bg-surface2"}`}>
              <t.icon /> {t.label}
            </button>
          ))}
          <button onClick={logout} className="w-full flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-left text-maroonLight hover:bg-surface2 mt-2 border-t border-cream/10 pt-4">
            <FaSignOutAlt /> Logout
          </button>
        </aside>

        <div className="card-surface p-6">
          {tab === "info" && (
            <form onSubmit={save} className="max-w-sm space-y-4">
              <h2 className="font-display text-xl font-semibold text-cream mb-2">Personal Information</h2>
              <FieldRow label="Name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} />
              <FieldRow label="Phone" value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} />
              <FieldRow label="Email" value={user.email} onChange={() => {}} disabled />
              <button className="btn-primary" type="submit">Save Changes</button>
            </form>
          )}

          {tab === "orders" && (
            <div>
              <h2 className="font-display text-xl font-semibold text-cream mb-4">My Orders</h2>
              {orders.length === 0 ? (
                <EmptyState text="No orders yet." cta="Browse Menu" to="/menu" />
              ) : (
                <div className="space-y-3">
                  {orders.map((o) => (
                    <div key={o.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-xl border border-cream/10 p-4">
                      <div>
                        <p className="font-semibold text-cream">{o.id} &middot; <span className="text-marigold">{o.status}</span></p>
                        <p className="text-xs text-creamMuted">{new Date(o.createdAt).toLocaleString()} &middot; {o.items.length} items &middot; ₹{o.total}</p>
                      </div>
                      <Link to={`/order-tracking/${o.id}`} className="btn-outline !px-3 !py-1.5 text-xs self-start">Track Order</Link>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {tab === "wishlist" && (
            <div>
              <h2 className="font-display text-xl font-semibold text-cream mb-4">Wishlist</h2>
              {wishlist.length === 0 ? <EmptyState text="Your wishlist is empty." cta="Browse Menu" to="/menu" /> : (
                <div className="grid gap-4 sm:grid-cols-2">
                  {wishlist.map((f) => (
                    <Link key={f.id} to={`/food/${f.id}`} className="flex gap-3 rounded-xl border border-cream/10 p-3 hover:border-marigold transition-colors">
                      <img src={f.image} alt={f.name} className="h-14 w-14 rounded-lg object-cover" />
                      <div>
                        <p className="font-semibold text-cream text-sm">{f.name}</p>
                        <p className="text-marigold text-sm font-bold">₹{f.discountPrice ?? f.price}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          )}

          {tab === "addresses" && (
            <div>
              <h2 className="font-display text-xl font-semibold text-cream mb-4">Saved Addresses</h2>
              <EmptyState text="No saved addresses yet — add one during checkout." cta="Go to Checkout" to="/cart" />
            </div>
          )}

          {tab === "coupons" && (
            <div>
              <h2 className="font-display text-xl font-semibold text-cream mb-4">Your Coupons</h2>
              <div className="space-y-3">
                {coupons.map((c) => (
                  <div key={c.code} className="flex items-center justify-between rounded-xl border border-cream/10 p-4">
                    <div>
                      <p className="font-semibold text-marigold">{c.code}</p>
                      <p className="text-xs text-creamMuted">{c.description}</p>
                    </div>
                    <FaStar className="text-marigold" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === "settings" && (
            <div>
              <h2 className="font-display text-xl font-semibold text-cream mb-4">Account Settings</h2>
              <p className="text-creamMuted text-sm mb-4">Role: <span className="text-cream font-semibold">{user.role}</span></p>
              <button onClick={logout} className="btn-maroon">Logout</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function FieldRow({ label, value, onChange, disabled }) {
  return (
    <label className="block">
      <span className="text-xs font-semibold text-creamMuted">{label}</span>
      <input disabled={disabled} value={value} onChange={(e) => onChange(e.target.value)} className="mt-1 w-full rounded-lg bg-surface2 px-3 py-2 text-sm text-cream disabled:opacity-50 focus:outline-none focus:ring-1 focus:ring-marigold" />
    </label>
  );
}

function EmptyState({ text, cta, to }) {
  return (
    <div className="text-center py-10">
      <p className="text-creamMuted mb-4">{text}</p>
      <Link to={to} className="btn-primary">{cta}</Link>
    </div>
  );
}
