import { useState } from "react";
import { coupons as seedCoupons } from "../data/coupons";

const KEY = "rr_admin_coupons";
const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || seedCoupons; } catch { return seedCoupons; } };
const save = (list) => localStorage.setItem(KEY, JSON.stringify(list));

export default function AdminCoupons() {
  const [list, setList] = useState(load());
  const [form, setForm] = useState({ code: "", discount: "", minOrder: "", expiry: "" });

  const addCoupon = (e) => {
    e.preventDefault();
    if (!form.code || !form.discount) return;
    const next = [...list, { ...form, discountType: "flat", discount: Number(form.discount), minOrder: Number(form.minOrder || 0), description: `₹${form.discount} OFF` }];
    setList(next);
    save(next);
    setForm({ code: "", discount: "", minOrder: "", expiry: "" });
  };

  const remove = (code) => {
    const next = list.filter((c) => c.code !== code);
    setList(next);
    save(next);
  };

  return (
    <div>
      <h1 className="font-display text-2xl font-semibold text-cream mb-6">Manage Coupons</h1>
      <form onSubmit={addCoupon} className="card-surface p-5 grid gap-4 sm:grid-cols-4 mb-8">
        <Input label="Code" value={form.code} onChange={(v) => setForm({ ...form, code: v.toUpperCase() })} />
        <Input label="Discount (₹)" type="number" value={form.discount} onChange={(v) => setForm({ ...form, discount: v })} />
        <Input label="Min Order (₹)" type="number" value={form.minOrder} onChange={(v) => setForm({ ...form, minOrder: v })} />
        <Input label="Expiry" type="date" value={form.expiry} onChange={(v) => setForm({ ...form, expiry: v })} />
        <button className="btn-primary sm:col-span-4 justify-self-start" type="submit">Create Coupon</button>
      </form>

      <div className="card-surface overflow-x-auto">
        <table className="w-full text-sm">
          <thead><tr className="text-left text-creamMuted border-b border-cream/10"><th className="p-3">Code</th><th className="p-3">Discount</th><th className="p-3">Min Order</th><th className="p-3">Expiry</th><th className="p-3">Actions</th></tr></thead>
          <tbody>
            {list.map((c) => (
              <tr key={c.code} className="border-b border-cream/5">
                <td className="p-3 text-marigold font-semibold">{c.code}</td>
                <td className="p-3 text-cream">₹{c.discount}</td>
                <td className="p-3 text-creamMuted">₹{c.minOrder}</td>
                <td className="p-3 text-creamMuted">{c.expiry}</td>
                <td className="p-3"><button onClick={() => remove(c.code)} className="text-xs text-maroonLight hover:underline">Delete</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Input({ label, value, onChange, type = "text" }) {
  return (
    <label className="block">
      <span className="text-xs font-semibold text-creamMuted">{label}</span>
      <input type={type} value={value} onChange={(e) => onChange(e.target.value)} className="mt-1 w-full rounded-lg bg-surface2 px-3 py-2 text-sm text-cream" />
    </label>
  );
}
