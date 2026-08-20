import { Outlet } from "react-router-dom";
import AdminSidebar from "./AdminSidebar";

export default function AdminLayout() {
  return (
    <div className="container-px py-10 grid gap-8 lg:grid-cols-[220px_1fr]">
      <AdminSidebar />
      <div><Outlet /></div>
    </div>
  );
}
