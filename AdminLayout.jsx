import Sidebar from "./Sidebar";
import { Outlet } from "react-router-dom";
import "./Dashboard.css";

function AdminLayout() {
  return (
    <div className="dashboard">

      <Sidebar />

      <div className="content">
        <Outlet />
      </div>

    </div>
  );
}

export default AdminLayout;