import { createContext, useContext, useEffect, useState } from "react";
import { USE_API } from "../config";
import { apiRegister, apiLogin, apiGetProfile, apiUpdateProfile, setToken, clearToken, getToken } from "../services/api";

const AuthContext = createContext(null);

const USERS_KEY = "rr_users";
const SESSION_KEY = "rr_session";

function readUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
  } catch {
    return [];
  }
}
function writeUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(SESSION_KEY));
    } catch {
      return null;
    }
  });
  const [loading, setLoading] = useState(USE_API);

  // On load, if API mode + a token exists, fetch the live profile
  useEffect(() => {
    if (!USE_API) { setLoading(false); return; }
    const token = getToken();
    if (!token) { setLoading(false); return; }
    apiGetProfile()
      .then((res) => setUser(res.data))
      .catch(() => { clearToken(); setUser(null); })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (user) localStorage.setItem(SESSION_KEY, JSON.stringify(user));
    else localStorage.removeItem(SESSION_KEY);
  }, [user]);

  const register = async ({ name, email, phone, password }) => {
    if (USE_API) {
      try {
        const res = await apiRegister({ name, email, phone, password });
        setToken(res.data.token);
        setUser(res.data);
        return { success: true };
      } catch (err) {
        return { success: false, message: err.message };
      }
    }
    const users = readUsers();
    if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
      return { success: false, message: "An account with this email already exists." };
    }
    const newUser = { id: Date.now(), name, email, phone, password, role: "customer", addresses: [], orders: [], createdAt: new Date().toISOString() };
    writeUsers([...users, newUser]);
    const { password: _pw, ...safeUser } = newUser;
    setUser(safeUser);
    return { success: true };
  };

  const login = async ({ email, password }) => {
    if (USE_API) {
      try {
        const res = await apiLogin({ email, password });
        setToken(res.data.token);
        setUser(res.data);
        return { success: true };
      } catch (err) {
        return { success: false, message: err.message };
      }
    }
    // Demo admin shortcut (mock mode only)
    if (email === "admin@royalrasoi.com" && password === "admin123") {
      const adminUser = { id: "admin", name: "Admin", email, role: "admin" };
      setUser(adminUser);
      return { success: true };
    }
    const users = readUsers();
    const found = users.find((u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
    if (!found) return { success: false, message: "Invalid email or password." };
    const { password: _pw, ...safeUser } = found;
    setUser(safeUser);
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    if (USE_API) clearToken();
  };

  const updateProfile = async (updates) => {
    if (USE_API) {
      const res = await apiUpdateProfile(updates);
      setUser(res.data);
      return;
    }
    setUser((u) => {
      const next = { ...u, ...updates };
      const users = readUsers().map((x) => (x.id === next.id ? { ...x, ...updates } : x));
      writeUsers(users);
      return next;
    });
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, updateProfile, isAdmin: user?.role === "admin" }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
