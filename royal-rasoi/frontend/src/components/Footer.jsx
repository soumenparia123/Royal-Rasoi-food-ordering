import { Link } from "react-router-dom";
import { FaInstagram, FaFacebook, FaYoutube, FaTwitter } from "react-icons/fa";
import { useState } from "react";
import { useToast } from "../context/ToastContext";

export default function Footer() {
  const [email, setEmail] = useState("");
  const { showToast } = useToast();

  const subscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    showToast("Subscribed! Watch your inbox for offers.");
    setEmail("");
  };

  return (
    <footer className="bg-surface text-cream mt-20">
      <div className="container-px py-14 grid grid-cols-2 gap-10 sm:grid-cols-3 lg:grid-cols-5">
        <div className="col-span-2 lg:col-span-1">
          <Link to="/" className="flex items-center gap-2 font-display text-lg font-bold mb-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-marigold text-ink">RR</span>
            Royal Rasoi
          </Link>
          <p className="text-sm text-creamMuted">Taste That Feels Like Home.</p>
          <div className="flex gap-3 mt-4 text-creamMuted">
            <FaInstagram className="hover:text-marigold cursor-pointer" />
            <FaFacebook className="hover:text-marigold cursor-pointer" />
            <FaYoutube className="hover:text-marigold cursor-pointer" />
            <FaTwitter className="hover:text-marigold cursor-pointer" />
          </div>
        </div>

        <FooterCol title="Company" links={[["About", "/about"], ["Contact", "/contact"], ["Careers", "/about"]]} />
        <FooterCol title="Support" links={[["Help Center", "/contact"], ["FAQ", "/about"], ["Privacy Policy", "/about"], ["Terms", "/about"]]} />
        <FooterCol title="Food" links={[["Menu", "/menu"], ["Offers", "/offers"], ["Popular Items", "/menu"]]} />

        <div>
          <h4 className="font-display font-semibold mb-3">Stay Updated</h4>
          <p className="text-sm text-creamMuted mb-3">Get offers straight to your inbox.</p>
          <form onSubmit={subscribe} className="flex gap-2">
            <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="Email address" className="min-w-0 flex-1 rounded-full bg-surface2 px-3 py-2 text-sm placeholder:text-creamMuted focus:outline-none" />
            <button className="btn-primary !px-3 !py-2 text-xs">Join</button>
          </form>
        </div>
      </div>
      <div className="border-t border-cream/10 py-5 text-center text-xs text-creamMuted">
        © {new Date().getFullYear()} Royal Rasoi. All rights reserved.
      </div>
    </footer>
  );
}

function FooterCol({ title, links }) {
  return (
    <div>
      <h4 className="font-display font-semibold mb-3">{title}</h4>
      <ul className="space-y-2 text-sm text-creamMuted">
        {links.map(([label, to], i) => (
          <li key={i}><Link to={to} className="hover:text-marigold transition-colors">{label}</Link></li>
        ))}
      </ul>
    </div>
  );
}
