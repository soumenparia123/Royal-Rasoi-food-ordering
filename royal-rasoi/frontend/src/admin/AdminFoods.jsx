import { useState } from "react";
import { FaPlus, FaTrash, FaEdit } from "react-icons/fa";
import { listFoods, addFood, updateFood, deleteFood, toggleAvailability } from "../services/foodService";
import { categories } from "../data/categories";
import { useToast } from "../context/ToastContext";

const empty = { name: "", category: categories[0].id, price: "", discountPrice: "", image: "", vegetarian: false, description: "" };

export default function AdminFoods() {
  const [foods, setFoods] = useState(listFoods());
  const [form, setForm] = useState(empty);
  const [editingId, setEditingId] = useState(null);
  const { showToast } = useToast();

  const refresh = () => setFoods(listFoods());

  const submit = (e) => {
    e.preventDefault();
    if (!form.name || !form.price) return;
    if (editingId) {
      updateFood(editingId, { ...form, price: Number(form.price), discountPrice: form.discountPrice ? Number(form.discountPrice) : undefined });
      showToast("Food item updated");
    } else {
      addFood({ ...form, price: Number(form.price), discountPrice: form.discountPrice ? Number(form.discountPrice) : undefined });
      showToast("Food item added");
    }
    setForm(empty);
    setEditingId(null);
    refresh();
  };

  const edit = (f) => {
    setForm({ name: f.name, category: f.category, price: f.price, discountPrice: f.discountPrice || "", image: f.image, vegetarian: f.vegetarian, description: f.description || "" });
    setEditingId(f.id);
  };

  const remove = (id) => {
    deleteFood(id);
    showToast("Food item deleted", "info");
    refresh();
  };

  return (
    <div>
      <h1 className="font-display text-2xl font-semibold text-cream mb-6">Manage Foods</h1>

      <form onSubmit={submit} className="card-surface p-5 grid gap-4 sm:grid-cols-2 mb-8">
        <Input label="Name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} />
        <label className="block">
          <span className="text-xs font-semibold text-creamMuted">Category</span>
          <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="mt-1 w-full rounded-lg bg-surface2 px-3 py-2 text-sm text-cream">
            {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </label>
        <Input label="Price (₹)" type="number" value={form.price} onChange={(v) => setForm({ ...form, price: v })} />
        <Input label="Discount Price (₹)" type="number" value={form.discountPrice} onChange={(v) => setForm({ ...form, discountPrice: v })} />
        <Input label="Image URL" value={form.image} onChange={(v) => setForm({ ...form, image: v })} />
        <label className="flex items-center gap-2 text-sm text-creamMuted mt-6">
          <input type="checkbox" checked={form.vegetarian} onChange={(e) => setForm({ ...form, vegetarian: e.target.checked })} className="accent-marigold" /> Vegetarian
        </label>
        <label className="block sm:col-span-2">
          <span className="text-xs font-semibold text-creamMuted">Description</span>
          <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={2} className="mt-1 w-full rounded-lg bg-surface2 px-3 py-2 text-sm text-cream" />
        </label>
        <div className="sm:col-span-2 flex gap-3">
          <button className="btn-primary" type="submit"><FaPlus /> {editingId ? "Update Item" : "Add Item"}</button>
          {editingId && <button type="button" onClick={() => { setForm(empty); setEditingId(null); }} className="btn-outline">Cancel</button>}
        </div>
      </form>

      <div className="card-surface overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-creamMuted border-b border-cream/10">
              <th className="p-3">Name</th><th className="p-3">Category</th><th className="p-3">Price</th><th className="p-3">Status</th><th className="p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {foods.map((f) => (
              <tr key={f.id} className="border-b border-cream/5">
                <td className="p-3 text-cream">{f.name}</td>
                <td className="p-3 text-creamMuted">{f.category}</td>
                <td className="p-3 text-marigold font-semibold">₹{f.discountPrice ?? f.price}</td>
                <td className="p-3">
                  <button onClick={() => { toggleAvailability(f.id); refresh(); }} className={`text-xs rounded-full px-2 py-1 ${f.available === false ? "bg-maroon/30 text-maroonLight" : "bg-leaf/20 text-leaf"}`}>
                    {f.available === false ? "Unavailable" : "Available"}
                  </button>
                </td>
                <td className="p-3 flex gap-3 text-creamMuted">
                  <button onClick={() => edit(f)} className="hover:text-marigold"><FaEdit /></button>
                  <button onClick={() => remove(f.id)} className="hover:text-maroonLight"><FaTrash /></button>
                </td>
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
