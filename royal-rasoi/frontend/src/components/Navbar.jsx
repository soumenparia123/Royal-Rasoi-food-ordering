import { useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { FaSearch, FaHeart, FaShoppingBag, FaUserCircle, FaBars, FaTimes, FaSun, FaMoon } from "react-icons/fa";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";

const links = [
  { to: "/", label: "Home" },
  { to: "/menu", label: "Menu" },
  { to: "/menu", label: "Categories" },
  { to: "/offers", label: "Offers" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { itemCount } = useCart();
  const { wishlist } = useWishlist();
  const { user } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-50 transition-colors ${scrolled ? "bg-ink/95 backdrop-blur shadow-card" : "bg-ink"}`}>
      <div className="container-px flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-display text-xl font-bold text-cream">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-marigold text-ink">RR</span>
          Royal Rasoi
        </Link>

        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-cream/90">
          {links.map((l, i) => (
            <NavLink key={i} to={l.to} className={({ isActive }) => `hover:text-marigold transition-colors ${isActive ? "text-marigold" : ""}`}>
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-4 text-cream">
          <button onClick={() => navigate("/menu")} aria-label="Search" className="hidden sm:block hover:text-marigold transition-colors"><FaSearch /></button>
          <button onClick={toggleTheme} aria-label="Toggle theme" className="hidden sm:block hover:text-marigold transition-colors">
            {theme === "dark" ? <FaSun /> : <FaMoon />}
          </button>
          <Link to="/wishlist" className="relative hover:text-marigold transition-colors">
            <FaHeart />
            {wishlist.length > 0 && <span className="absolute -top-2 -right-2 h-4 w-4 rounded-full bg-marigold text-[10px] font-bold text-ink flex items-center justify-center">{wishlist.length}</span>}
          </Link>
          <Link to="/cart" className="relative hover:text-marigold transition-colors">
            <FaShoppingBag />
            {itemCount > 0 && <span className="absolute -top-2 -right-2 h-4 w-4 rounded-full bg-marigold text-[10px] font-bold text-ink flex items-center justify-center">{itemCount}</span>}
          </Link>
          <Link to={user ? "/profile" : "/login"} className="hover:text-marigold transition-colors flex items-center gap-1.5">
            <FaUserCircle className="text-lg" />
            <span className="hidden lg:inline text-sm">{user ? user.name.split(" ")[0] : "Login"}</span>
          </Link>
          <button className="lg:hidden" onClick={() => setOpen((o) => !o)} aria-label="Menu">
            {open ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden bg-surface border-t border-cream/10 px-5 py-4 flex flex-col gap-3 text-cream">
          {links.map((l, i) => (
            <Link key={i} to={l.to} onClick={() => setOpen(false)} className="py-1 text-sm font-medium hover:text-marigold">{l.label}</Link>
          ))}
        </div>
      )}
    </header>
  );
}
