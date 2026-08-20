import { useEffect, useState } from "react";
import { USE_API } from "../config";
import { api } from "../services/api";
import LoadingSpinner from "../components/LoadingSpinner";

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const refresh = () => {
    if (USE_API) {
      api.get("/users", { auth: true }).then((res) => setUsers(res.data)).finally(() => setLoading(false));
    } else {
      try { setUsers(JSON.parse(localStorage.getItem("rr_users")) || []); } catch { setUsers([]); }
      setLoading(false);
    }
  };

  useEffect(refresh, []);

  const removeUser = async (id) => {
    if (USE_API) {
      await api.delete(`/users/${id}`, { auth: true }).catch(() => {});
      refresh();
      return;
    }
    const next = users.filter((u) => u.id !== id);
    setUsers(next);
    localStorage.setItem("rr_users", JSON.stringify(next));
  };

  const toggleBlock = async (u) => {
    if (USE_API) {
      await api.put(`/users/${u._id}`, { blocked: !u.blocked }, { auth: true }).catch(() => {});
      refresh();
      return;
    }
    const next = users.map((x) => (x.id === u.id ? { ...x, blocked: !x.blocked } : x));
    setUsers(next);
    localStorage.setItem("rr_users", JSON.stringify(next));
  };

  if (loading) return <LoadingSpinner className="py-24" />;

  return (
    <div>
      <h1 className="font-display text-2xl font-semibold text-cream mb-6">Manage Users</h1>
      <div className="card-surface overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-creamMuted border-b border-cream/10">
              <th className="p-3">Name</th><th className="p-3">Email</th><th className="p-3">Status</th><th className="p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.length === 0 && <tr><td colSpan={4} className="p-6 text-center text-creamMuted">No registered customers yet.</td></tr>}
            {users.map((u) => (
              <tr key={u.id || u._id} className="border-b border-cream/5">
                <td className="p-3 text-cream">{u.name}</td>
                <td className="p-3 text-creamMuted">{u.email}</td>
                <td className="p-3">
                  <span className={`text-xs rounded-full px-2 py-1 ${u.blocked ? "bg-maroon/30 text-maroonLight" : "bg-leaf/20 text-leaf"}`}>{u.blocked ? "Blocked" : "Active"}</span>
                </td>
                <td className="p-3 flex gap-3">
                  <button onClick={() => toggleBlock(u)} className="text-xs text-marigold hover:underline">{u.blocked ? "Unblock" : "Block"}</button>
                  <button onClick={() => removeUser(u.id || u._id)} className="text-xs text-maroonLight hover:underline">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
