import { useEffect, useState } from "react";
import { allOrders, updateOrderStatus as mockUpdateStatus, cancelOrder as mockCancelOrder, ORDER_STAGES } from "../services/orderService";
import { fetchOrders } from "../services/ordersApi";
import { USE_API } from "../config";
import { api } from "../services/api";
import LoadingSpinner from "../components/LoadingSpinner";

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const refresh = () => {
    if (USE_API) {
      fetchOrders().then(setOrders).finally(() => setLoading(false));
    } else {
      setOrders(allOrders());
      setLoading(false);
    }
  };

  useEffect(refresh, []);

  const changeStatus = async (order, status) => {
    if (USE_API) {
      await api.put(`/orders/${order._id || order.id}/status`, { status }, { auth: true }).catch(() => {});
    } else {
      mockUpdateStatus(order.id, status);
    }
    refresh();
  };

  const cancel = async (order) => {
    if (USE_API) {
      await api.put(`/orders/${order._id || order.id}/status`, { status: "Cancelled" }, { auth: true }).catch(() => {});
    } else {
      mockCancelOrder(order.id);
    }
    refresh();
  };

  if (loading) return <LoadingSpinner className="py-24" />;

  return (
    <div>
      <h1 className="font-display text-2xl font-semibold text-cream mb-6">Manage Orders</h1>
      <div className="card-surface overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-creamMuted border-b border-cream/10">
              <th className="p-3">Order ID</th><th className="p-3">Items</th><th className="p-3">Total</th><th className="p-3">Status</th><th className="p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.length === 0 && (
              <tr><td colSpan={5} className="p-6 text-center text-creamMuted">No orders yet.</td></tr>
            )}
            {orders.map((o) => (
              <tr key={o.id} className="border-b border-cream/5">
                <td className="p-3 text-cream">{o.id}</td>
                <td className="p-3 text-creamMuted">{o.items.length} items</td>
                <td className="p-3 text-marigold font-semibold">₹{o.total}</td>
                <td className="p-3">
                  <select
                    value={o.status}
                    onChange={(e) => changeStatus(o, e.target.value)}
                    className="rounded-full bg-surface2 text-cream text-xs px-2 py-1"
                  >
                    {ORDER_STAGES.map((s) => <option key={s} value={s}>{s}</option>)}
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </td>
                <td className="p-3">
                  <button onClick={() => cancel(o)} className="text-xs text-maroonLight hover:underline">Cancel</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
