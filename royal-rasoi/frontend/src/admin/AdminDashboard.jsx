import { useEffect, useState } from "react";
import { FaShoppingBag, FaRupeeSign, FaUsers, FaUtensils, FaHourglassHalf } from "react-icons/fa";
import { foods as mockFoods } from "../data/foods";
import { allOrders } from "../services/orderService";
import { fetchOrders } from "../services/ordersApi";
import { USE_API } from "../config";
import { api } from "../services/api";
import LoadingSpinner from "../components/LoadingSpinner";

export default function AdminDashboard() {
  const [loading, setLoading] = useState(USE_API);
  const [stats, setStats] = useState(null);
  const [recentOrders, setRecentOrders] = useState([]);

  useEffect(() => {
    let active = true;

    if (USE_API) {
      Promise.all([api.get("/users/admin/stats", { auth: true }), fetchOrders()])
        .then(([statsRes, orders]) => {
          if (!active) return;
          setStats(statsRes.data);
          setRecentOrders(orders.slice(0, 6));
          setLoading(false);
        })
        .catch(() => setLoading(false));
      return () => { active = false; };
    }

    const orders = allOrders();
    const revenue = orders.reduce((s, o) => s + (o.status !== "Cancelled" ? o.total : 0), 0);
    const pendingOrders = orders.filter((o) => o.status !== "Delivered" && o.status !== "Cancelled").length;
    const users = JSON.parse(localStorage.getItem("rr_users") || "[]");
    setStats({ totalOrders: orders.length, revenue, totalCustomers: users.length, totalFoods: mockFoods.length, pendingOrders });
    setRecentOrders(orders.slice(0, 6));
    setLoading(false);
    return () => { active = false; };
  }, []);

  if (loading || !stats) return <LoadingSpinner className="py-24" />;

  const cards = [
    { label: "Total Orders", value: stats.totalOrders, icon: FaShoppingBag },
    { label: "Revenue", value: `₹${stats.revenue}`, icon: FaRupeeSign },
    { label: "Customers", value: stats.totalCustomers, icon: FaUsers },
    { label: "Food Items", value: stats.totalFoods, icon: FaUtensils },
    { label: "Pending Orders", value: stats.pendingOrders, icon: FaHourglassHalf },
  ];

  return (
    <div>
      <h1 className="font-display text-2xl font-semibold text-cream mb-6">Dashboard</h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5 mb-8">
        {cards.map((c) => (
          <div key={c.label} className="card-surface p-5">
            <c.icon className="text-marigold text-xl mb-2" />
            <p className="font-display text-2xl font-bold text-cream">{c.value}</p>
            <p className="text-xs text-creamMuted mt-1">{c.label}</p>
          </div>
        ))}
      </div>

      <div className="card-surface p-5">
        <p className="font-display font-semibold text-cream mb-4">Recent Orders</p>
        {recentOrders.length === 0 ? <p className="text-creamMuted text-sm">No orders placed yet.</p> : (
          <div className="space-y-2">
            {recentOrders.map((o) => (
              <div key={o.id} className="flex justify-between text-sm border-b border-cream/10 pb-2">
                <span className="text-cream">{o.id}</span>
                <span className="text-creamMuted">{o.status}</span>
                <span className="text-marigold font-semibold">₹{o.total}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
