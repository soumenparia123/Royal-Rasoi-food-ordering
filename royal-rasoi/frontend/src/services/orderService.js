const ORDERS_KEY = "rr_orders";

export const ORDER_STAGES = ["Order Placed", "Restaurant Accepted", "Food Preparing", "Food Ready", "Out for Delivery", "Delivered"];

function readOrders() {
  try {
    return JSON.parse(localStorage.getItem(ORDERS_KEY)) || [];
  } catch {
    return [];
  }
}
function writeOrders(orders) {
  localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
}

export function createOrder({ userId, items, address, deliveryOption, paymentMethod, subtotal, discount, deliveryFee, tax, total }) {
  const orders = readOrders();
  const order = {
    id: "RR" + Math.floor(100000 + Math.random() * 900000),
    userId: userId || "guest",
    items,
    address,
    deliveryOption,
    paymentMethod,
    subtotal,
    discount,
    deliveryFee,
    tax,
    total,
    status: ORDER_STAGES[0],
    stageIndex: 0,
    estimatedMinutes: deliveryOption === "Express Delivery" ? 20 : deliveryOption === "Pickup" ? 15 : 40,
    createdAt: new Date().toISOString(),
  };
  writeOrders([order, ...orders]);
  return order;
}

export function getOrders(userId) {
  const all = readOrders();
  return userId ? all.filter((o) => o.userId === userId) : all;
}

export function getOrderById(id) {
  return readOrders().find((o) => o.id === id);
}

export function advanceOrderStage(id) {
  const orders = readOrders();
  const updated = orders.map((o) => {
    if (o.id !== id) return o;
    const nextIndex = Math.min(o.stageIndex + 1, ORDER_STAGES.length - 1);
    return { ...o, stageIndex: nextIndex, status: ORDER_STAGES[nextIndex] };
  });
  writeOrders(updated);
  return updated.find((o) => o.id === id);
}

export function updateOrderStatus(id, status) {
  const stageIndex = ORDER_STAGES.indexOf(status);
  const orders = readOrders().map((o) => (o.id === id ? { ...o, status, stageIndex: stageIndex >= 0 ? stageIndex : o.stageIndex } : o));
  writeOrders(orders);
}

export function cancelOrder(id) {
  const orders = readOrders().map((o) => (o.id === id ? { ...o, status: "Cancelled" } : o));
  writeOrders(orders);
}

export function allOrders() {
  return readOrders();
}
