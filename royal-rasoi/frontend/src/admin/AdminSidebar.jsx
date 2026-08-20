import { NavLink } from "react-router-dom";
import { FaTachometerAlt, FaUtensils, FaBoxOpen, FaUsers, FaTags } from "react-icons/fa";

const links = [
  { to: "/admin", label: "Dashboard", icon: FaTachometerAlt, end: true },
  { to: "/admin/foods", label: "Manage Foods", icon: FaUtensils },
  { to: "/admin/orders", label: "Manage Orders", icon: FaBoxOpen },
  { to: "/admin/users", label: "Manage Users", icon: FaUsers },
  { to: "/admin/coupons", label: "Manage Coupons", icon: FaTags },
];

export default function AdminSidebar() {
  return (
    <aside className="card-surface p-3 h-fit lg:sticky lg:top-24">
      {links.map((l) => (
        <NavLink
          key={l.to}
          to={l.to}
          end={l.end}
          className={({ isActive }) => `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium ${isActive ? "bg-marigold text-ink" : "text-creamMuted hover:bg-surface2"}`}
        >
          <l.icon /> {l.label}
        </NavLink>
      ))}
    </aside>
  );
}
