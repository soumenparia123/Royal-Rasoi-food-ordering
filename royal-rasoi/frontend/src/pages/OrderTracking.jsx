import { useEffect, useState } from "react";
import { useParams, Navigate, Link } from "react-router-dom";
import { fetchOrderById } from "../services/ordersApi";
import { advanceOrderStage, ORDER_STAGES } from "../services/orderService";
import { USE_API } from "../config";
import OrderTracker from "../components/OrderTracker";
import LoadingSpinner from "../components/LoadingSpinner";

export default function OrderTracking() {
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

  // Mock mode: simulate the order progressing through stages automatically.
  // API mode: poll the server so admin-driven status updates show up here.
  useEffect(() => {
    if (!order || order.stageIndex >= ORDER_STAGES.length - 1 || order.status === "Cancelled") return;

    if (!USE_API) {
      const t = setTimeout(() => setOrder(advanceOrderStage(id)), 4000);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => fetchOrderById(id).then(setOrder).catch(() => {}), 5000);
    return () => clearTimeout(t);
  }, [order, id]);

  if (notFound) return <Navigate to="/profile" replace />;
  if (!order) return <LoadingSpinner className="py-32" />;

  return (
    <div className="container-px py-14 max-w-xl mx-auto">
      <p className="eyebrow">Order {order.id}</p>
      <h1 className="font-display text-3xl font-semibold text-cream mt-1 mb-8">Track Your Order</h1>
      <div className="card-surface p-6">
        <OrderTracker stageIndex={order.stageIndex} cancelled={order.status === "Cancelled"} />
      </div>
      <p className="text-sm text-creamMuted mt-4">Estimated delivery: {order.estimatedMinutes} minutes from order time.</p>
      <Link to="/profile" className="text-marigold text-sm font-semibold hover:underline mt-4 inline-block">&larr; Back to my orders</Link>
    </div>
  );
}
