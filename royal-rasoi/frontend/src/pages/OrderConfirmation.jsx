import { useEffect, useState } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import { fetchOrderById } from "../services/ordersApi";
import LoadingSpinner from "../components/LoadingSpinner";

export default function OrderConfirmation() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    let active = true;
    fetchOrderById(id)
      .then((o) => { if (active) { if (o) setOrder(o); else setNotFound(true); } })
      .catch(() => { if (active) setNotFound(true); });
    return () => { active = false; };
  }, [id]);

  if (notFound) return <Navigate to="/" replace />;
  if (!order) return <LoadingSpinner className="py-32" />;

  return (
    <div className="container-px py-16 max-w-xl mx-auto text-center">
      <div className="text-5xl mb-4">🎉</div>
      <h1 className="font-display text-3xl font-semibold text-cream">Order Confirmed!</h1>
      <p className="text-creamMuted mt-2">Thank you — your order has been placed successfully.</p>

      <div className="card-surface mt-8 p-6 text-left space-y-3">
        <Row label="Order ID" value={order.id} />
        <Row label="Estimated Delivery" value={`${order.estimatedMinutes} minutes`} />
        <Row label="Delivery Address" value={`${order.address.house}, ${order.address.street}, ${order.address.city}, ${order.address.state} - ${order.address.pin}`} />
        <Row label="Payment Method" value={order.paymentMethod} />
        <div className="border-t border-cream/10 pt-3">
          <p className="text-xs font-semibold text-creamMuted mb-2">Items</p>
          {order.items.map((i) => (
            <div key={i.id || i.food} className="flex justify-between text-sm text-cream py-0.5">
              <span>{i.qty} × {i.name}</span><span>₹{i.qty * i.price}</span>
            </div>
          ))}
        </div>
        <div className="border-t border-cream/10 pt-3 flex justify-between">
          <span className="font-display font-semibold text-cream">Total Paid</span>
          <span className="font-display text-xl font-bold text-marigold">₹{order.total}</span>
        </div>
      </div>

      <Link to={`/order-tracking/${order.id}`} className="btn-primary mt-8 inline-flex">Track Order</Link>
    </div>
  );
}

function Row({ label, value }) {
  return (
    <div className="flex justify-between gap-4 text-sm">
      <span className="text-creamMuted flex-shrink-0">{label}</span>
      <span className="text-cream text-right">{value}</span>
    </div>
  );
}
