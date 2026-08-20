import { useState } from "react";
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock } from "react-icons/fa";
import { useToast } from "../context/ToastContext";

export default function Contact() {
  const { showToast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });

  const submit = (e) => {
    e.preventDefault();
    showToast("Message sent! We'll get back to you soon.");
    setForm({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <div className="container-px py-10">
      <p className="eyebrow">Get in touch</p>
      <h1 className="font-display text-3xl font-semibold text-cream mt-1 mb-8">Contact Us</h1>

      <div className="grid gap-10 lg:grid-cols-[1fr_1fr]">
        <form onSubmit={submit} className="card-surface p-6 space-y-4">
          <Field label="Name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} required />
          <Field label="Email" type="email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} required />
          <Field label="Phone" value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} />
          <label className="block">
            <span className="text-xs font-semibold text-creamMuted">Message</span>
            <textarea required rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="mt-1 w-full rounded-lg bg-surface2 px-3 py-2 text-sm text-cream focus:outline-none focus:ring-1 focus:ring-marigold" />
          </label>
          <button className="btn-primary w-full" type="submit">Send Message</button>
        </form>

        <div className="space-y-5">
          <div className="card-surface p-6 space-y-4">
            <InfoRow icon={FaMapMarkerAlt} text="62,62 Uditi Co Operative Housing Society,Block A5,Kanchrapara..." />
            <InfoRow icon={FaPhone} text="+91 7811956380" />
            <InfoRow icon={FaEnvelope} text="pariasoumen44@gmail.com" />
            <InfoRow icon={FaClock} text="Open daily, 11:00 AM – 11:00 PM" />
          </div>
          <div className="card-surface overflow-hidden aspect-video flex items-center justify-center text-creamMuted text-sm">
            Map placeholder — embed Google Maps here
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({ label, type = "text", value, onChange, required }) {
  return (
    <label className="block">
      <span className="text-xs font-semibold text-creamMuted">{label}</span>
      <input required={required} type={type} value={value} onChange={(e) => onChange(e.target.value)} className="mt-1 w-full rounded-lg bg-surface2 px-3 py-2 text-sm text-cream focus:outline-none focus:ring-1 focus:ring-marigold" />
    </label>
  );
}

function InfoRow({ icon: Icon, text }) {
  return (
    <div className="flex items-center gap-3 text-creamMuted text-sm">
      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-marigold/15 text-marigold flex-shrink-0"><Icon /></span>
      {text}
    </div>
  );
}
