// Thin fetch wrapper around the Royal Rasoi Express API.
// Only used when VITE_USE_API=true (see src/config.js) — otherwise the app
// runs entirely on the mock data + localStorage services in src/data and
// src/services/{orderService,foodService}.js.

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
const TOKEN_KEY = "rr_token";

export const getToken = () => localStorage.getItem(TOKEN_KEY);
export const setToken = (token) => localStorage.setItem(TOKEN_KEY, token);
export const clearToken = () => localStorage.removeItem(TOKEN_KEY);

async function request(path, { method = "GET", body, auth = false } = {}) {
  const headers = { "Content-Type": "application/json" };
  if (auth) {
    const token = getToken();
    if (token) headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(`${API_URL}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.message || `Request failed with status ${res.status}`);
  }
  return data;
}

export const api = {
  get: (path, opts) => request(path, { ...opts, method: "GET" }),
  post: (path, body, opts) => request(path, { ...opts, method: "POST", body }),
  put: (path, body, opts) => request(path, { ...opts, method: "PUT", body }),
  delete: (path, opts) => request(path, { ...opts, method: "DELETE" }),
};

// --- Auth ---
export const apiRegister = (payload) => api.post("/auth/register", payload);
export const apiLogin = (payload) => api.post("/auth/login", payload);
export const apiGetProfile = () => api.get("/auth/profile", { auth: true });
export const apiUpdateProfile = (payload) => api.put("/auth/profile", payload, { auth: true });

// --- Foods ---
export const apiGetFoods = (params = {}) => {
  const qs = new URLSearchParams(Object.entries(params).filter(([, v]) => v !== "" && v != null)).toString();
  return api.get(`/foods${qs ? `?${qs}` : ""}`);
};
export const apiGetFoodById = (id) => api.get(`/foods/${id}`);

// --- Orders ---
export const apiCreateOrder = (payload) => api.post("/orders", payload, { auth: true });
export const apiGetOrders = () => api.get("/orders", { auth: true });
export const apiGetOrderById = (id) => api.get(`/orders/${id}`, { auth: true });

// --- Reviews ---
export const apiGetReviews = (foodId) => api.get(`/reviews/${foodId}`);
export const apiCreateReview = (payload) => api.post("/reviews", payload, { auth: true });

// --- Wishlist ---
export const apiGetWishlist = () => api.get("/wishlist", { auth: true });
export const apiAddToWishlist = (foodId) => api.post(`/wishlist/${foodId}`, undefined, { auth: true });
export const apiRemoveFromWishlist = (foodId) => api.delete(`/wishlist/${foodId}`, { auth: true });

// --- Coupons ---
export const apiGetCoupons = () => api.get("/coupons");
export const apiApplyCoupon = (code, subtotal) => api.post("/coupons/apply", { code, subtotal });
