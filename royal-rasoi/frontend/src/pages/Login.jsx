import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { FaEye, FaEyeSlash, FaGoogle } from "react-icons/fa";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";

export default function Login() {
  const { login } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: "", password: "" });
  const [remember, setRemember] = useState(true);
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    const result = await login(form);
    if (!result.success) { setError(result.message); return; }
    showToast("Login successful");
    navigate(location.state?.from?.pathname || "/");
  };

  return (
    <div className="container-px py-16 max-w-md mx-auto">
      <h1 className="font-display text-3xl font-semibold text-cream mb-1">Welcome Back</h1>
      <p className="text-creamMuted mb-8">Login to continue ordering.</p>

      <form onSubmit={submit} className="card-surface p-6 space-y-4">
        {error && <p className="text-sm text-maroonLight bg-maroon/15 border border-maroon rounded-lg px-3 py-2">{error}</p>}
        <Field label="Email" type="email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} required />
        <div className="relative">
          <Field label="Password" type={showPw ? "text" : "password"} value={form.password} onChange={(v) => setForm({ ...form, password: v })} required />
          <button type="button" onClick={() => setShowPw((s) => !s)} className="absolute right-3 top-8 text-creamMuted">
            {showPw ? <FaEyeSlash /> : <FaEye />}
          </button>
        </div>
        <div className="flex items-center justify-between text-sm">
          <label className="flex items-center gap-2 text-creamMuted cursor-pointer">
            <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} className="accent-marigold" /> Remember me
          </label>
          <button type="button" onClick={() => showToast("Password reset link sent (demo)", "info")} className="text-marigold hover:underline">Forgot Password?</button>
        </div>
        <button className="btn-primary w-full" type="submit">Login</button>
        <button type="button" onClick={() => showToast("Google login is illustrative in this demo", "info")} className="btn-outline w-full"><FaGoogle /> Continue with Google</button>
      </form>

      <p className="text-center text-sm text-creamMuted mt-5">
        New here? <Link to="/register" className="text-marigold font-semibold hover:underline">Create an account</Link>
      </p>
      <p className="text-center text-xs text-creamMuted mt-2">Demo admin: admin@royalrasoi.com / admin123</p>
    </div>
  );
}

export function Field({ label, type = "text", value, onChange, required }) {
  return (
    <label className="block">
      <span className="text-xs font-semibold text-creamMuted">{label}</span>
      <input required={required} type={type} value={value} onChange={(e) => onChange(e.target.value)} className="mt-1 w-full rounded-lg bg-surface2 px-3 py-2 text-sm text-cream focus:outline-none focus:ring-1 focus:ring-marigold" />
    </label>
  );
}
