import { useNavigate } from "react-router-dom";
import {
  FaHome,
  FaCut,
  FaUserMd,
  FaUserTie,
  FaHistory,
  FaSignOutAlt,
  FaMoneyBillWave,
} from "react-icons/fa";

function Sidebar() {
  const navigate = useNavigate();

  return (
    <div className="sidebar">
      <h2>🐾 Mozza</h2>
      <h2>Pet Grooming</h2>

      <ul>
        <li onClick={() => navigate("/dashboard")}>
          <FaHome /> Dashboard
        </li>

        <li onClick={() => navigate("/perawatan")}>
          <FaCut /> Perawatan
        </li>

        <li onClick={() => navigate("/dokter")}>
          <FaUserMd /> Dokter
        </li>

        <li onClick={() => navigate("/petugas")}>
          <FaUserTie /> Petugas
        </li>

        <li onClick={() => navigate("/transaksi")}>
          <FaHistory /> Riwayat Transaksi
        </li>

        <li
          onClick={() => {
            localStorage.removeItem("isLogin");
            navigate("/");
          }}
        >
          <FaSignOutAlt /> Logout
        </li>
      </ul>
    </div>
  );
}

export default Sidebar;