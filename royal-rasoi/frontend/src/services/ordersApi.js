// Unified order data source: talks to the real API when VITE_USE_API=true,
// otherwise falls back to the bundled localStorage-backed mock order service.
import { USE_API } from "../config";
import { apiCreateOrder, apiGetOrders, apiGetOrderById } from "./api";
import { createOrder as mockCreateOrder, getOrders as mockGetOrders, getOrderById as mockGetOrderById, ORDER_STAGES } from "./orderService";

const normalize = (o) => ({ ...o, id: o.orderCode || o.id, stageIndex: ORDER_STAGES.indexOf(o.status) });

export async function placeOrder({ userId, items, address, deliveryOption, paymentMethod, couponCode, subtotal, discount, deliveryFee, tax, total }) {
  if (!USE_API) {
    return mockCreateOrder({ userId, items, address, deliveryOption, paymentMethod, subtotal, discount, deliveryFee, tax, total });
  }
  const res = await apiCreateOrder({
    items: items.map((i) => ({ food: i.id, qty: i.qty })),
    address,
    deliveryOption,
    paymentMethod,
    couponCode,
  });
  return normalize(res.data);
}

export async function fetchOrders(userId) {
  if (!USE_API) return mockGetOrders(userId);
  const res = await apiGetOrders();
  return res.data.map(normalize);
}

export async function fetchOrderById(id) {
  if (!USE_API) return mockGetOrderById(id);
  const res = await apiGetOrderById(id);
  return normalize(res.data);
}
