import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { Field } from "./Login";

export default function Register() {
  const { register } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "", confirm: "" });
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirm) { setError("Passwords do not match"); return; }
    if (form.password.length < 6) { setError("Password must be at least 6 characters"); return; }
    const result = await register(form);
    if (!result.success) { setError(result.message); return; }
    showToast("Registration successful, welcome!");
    navigate("/");
  };

  return (
    <div className="container-px py-16 max-w-md mx-auto">
      <h1 className="font-display text-3xl font-semibold text-cream mb-1">Create Account</h1>
      <p className="text-creamMuted mb-8">Join Royal Rasoi for faster ordering.</p>

      <form onSubmit={submit} className="card-surface p-6 space-y-4">
        {error && <p className="text-sm text-maroonLight bg-maroon/15 border border-maroon rounded-lg px-3 py-2">{error}</p>}
        <Field label="Full Name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} required />
        <Field label="Email" type="email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} required />
        <Field label="Phone" value={form.phone} onChange={(v) => setForm({ ...form, phone: v.replace(/\D/g, "").slice(0, 10) })} required />
        <Field label="Password" type="password" value={form.password} onChange={(v) => setForm({ ...form, password: v })} required />
        <Field label="Confirm Password" type="password" value={form.confirm} onChange={(v) => setForm({ ...form, confirm: v })} required />
        <button className="btn-primary w-full" type="submit">Create Account</button>
      </form>

      <p className="text-center text-sm text-creamMuted mt-5">
        Already have an account? <Link to="/login" className="text-marigold font-semibold hover:underline">Login</Link>
      </p>
    </div>
  );
}
