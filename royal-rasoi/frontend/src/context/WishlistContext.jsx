import { createContext, useContext, useEffect, useState } from "react";
import { USE_API } from "../config";
import { apiGetWishlist, apiAddToWishlist, apiRemoveFromWishlist } from "../services/api";
import { useAuth } from "./AuthContext";

const WishlistContext = createContext(null);
const KEY = "rr_wishlist";

const normalize = (f) => ({ ...f, id: f._id || f.id });

export function WishlistProvider({ children }) {
  const { user } = useAuth() || {};
  const [wishlist, setWishlist] = useState(() => {
    if (USE_API) return [];
    try {
      return JSON.parse(localStorage.getItem(KEY)) || [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    if (!USE_API) return;
    if (!user) { setWishlist([]); return; }
    apiGetWishlist()
      .then((res) => setWishlist(res.data.map(normalize)))
      .catch(() => setWishlist([]));
  }, [user]);

  useEffect(() => {
    if (!USE_API) localStorage.setItem(KEY, JSON.stringify(wishlist));
  }, [wishlist]);

  const isWishlisted = (id) => wishlist.some((f) => f.id === id);

  const toggleWishlist = (food) => {
    const already = wishlist.some((f) => f.id === food.id);
    if (USE_API) {
      if (already) apiRemoveFromWishlist(food.id).catch(() => {});
      else apiAddToWishlist(food.id).catch(() => {});
    }
    setWishlist((prev) => (already ? prev.filter((f) => f.id !== food.id) : [...prev, food]));
  };

  const removeFromWishlist = (id) => {
    if (USE_API) apiRemoveFromWishlist(id).catch(() => {});
    setWishlist((prev) => prev.filter((f) => f.id !== id));
  };

  return (
    <WishlistContext.Provider value={{ wishlist, isWishlisted, toggleWishlist, removeFromWishlist }}>
      {children}
    </WishlistContext.Provider>
  );
}

export const useWishlist = () => useContext(WishlistContext);
