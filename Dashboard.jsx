import {
  FaHome,
  FaCut,
  FaUserMd,
  FaUserTie,
  FaHistory,
  FaSignOutAlt,
  FaClipboardList,
} from "react-icons/fa";

import {
  MdPets,
  MdMedicalServices
} from "react-icons/md";

import {
  GiDogHouse
} from "react-icons/gi";

import { useEffect, useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

import { Bar, Doughnut } from "react-chartjs-2";
import { FaSearch, FaBell } from "react-icons/fa";

import "./Dashboard.css";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

function Dashboard() {
  const navigate = useNavigate();

  const [data, setData] = useState(null);
  const [periode, setPeriode] = useState("bulanan");

  const handleLogout = () => {
    navigate("/");
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      const response = await api.get("/dashboard");
      setData(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  if (!data) {
    return <h2>Loading...</h2>;
  }

  const pemesananData = {
    harian: {
      labels: ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"],
      data: [5, 8, 6, 10, 12, 9, 4],
    },

    mingguan: {
      labels: ["Minggu 1", "Minggu 2", "Minggu 3", "Minggu 4"],
      data: [25, 30, 28, 35],
    },

    bulanan: {
      labels: ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun"],
      data: [50, 65, 80, 75, 90, 120],
    },
  };

  const chartData = {
    labels: pemesananData[periode].labels,

    datasets: [
      {
        label: "Jumlah Pemesanan",
        data: pemesananData[periode].data,
        backgroundColor: "#A78BFA",
        borderRadius: 10,
      },
    ],
  };

  const statusData = {
    labels: ["Menunggu", "Diproses", "Selesai"],

    datasets: [
      {
        data: [8, 12, 25],

        backgroundColor: [
          "#FDE68A",
          "#93C5FD",
          "#86EFAC",
        ],

        borderWidth: 1,
      },
    ],
  };

  return (
    <div className="dashboard">

      <div className="content">

        <div className="topbar">

  <div className="search-box">
    <FaSearch className="search-icon" />
    <input 
      type="text"
      placeholder ="Search"
    />
  </div>

  <div className="topbar-right">

    <div className="notification">
      <FaBell />
    </div>

    <div className="profile">
      <img
        src="https://i.pravatar.cc/100"
        alt="Profile"
      />

      <div>
        <h4>Admin</h4>
        <span>Administrator</span>
      </div>
    </div>

  </div>

</div>

      <h2>Selamat Datang, Admin!</h2>
    <div className="welcome-box">
      <p>
        Kelola layanan pet grooming dan pantau aktivitas pemesanan dengan mudah.
      </p>
    </div>

<div className="cards">

  <div className="card pink">
    <div className="card-top">
      <FaUserTie size={30}/>
      <h3>{data.totalPetugas}</h3>
    </div>
    <p>Petugas</p>
  </div>

  <div className="card blue">
    <div className="card-top">
      <MdMedicalServices size={30}/>
      <h3>{data.totalDokter}</h3>
    </div>
    <p>Dokter</p>
  </div>

  <div className="card green">
    <div className="card-top">
      <FaCut size={30}/>
      <h3>{data.totalPerawatan}</h3>
    </div>
    <p>Perawatan</p>
  </div>

  <div className="card yellow">
    <div className="card-top">
      <FaClipboardList size={30}/>
      <h3>{data.totalPemesanan}</h3>
    </div>
    <p>Pemesanan</p>
  </div>

</div>

        <div className="charts">

          <div className="chart-box">

            <h3>📈 Statistik Pemesanan</h3>

            <div className="filter-buttons">

              <button
                className={periode === "harian" ? "active" : ""}
                onClick={() => setPeriode("harian")}
              >
                Harian
              </button>

              <button
                className={periode === "mingguan" ? "active" : ""}
                onClick={() => setPeriode("mingguan")}
              >
                Mingguan
              </button>

              <button
                className={periode === "bulanan" ? "active" : ""}
                onClick={() => setPeriode("bulanan")}
              >
                Bulanan
              </button>

            </div>

            <Bar
              data={chartData}
              options={{
                responsive: true,
                maintainAspectRatio: false,

                plugins: {
                  legend: {
                    display: false
                  }
                },

                scales: {
                  y: {
                    beginAtZero: true,
                    grid: {
                      color: "#f1f1f1"
                    }
                  },
                  x: {
                    grid: {
                      display: false
                    }
                  }
                }
              }}
            />

          </div>

          <div className="chart-box">

            <h3>📋 Status Pemesanan</h3>

              <Doughnut
                data={statusData}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,

                  plugins: {
                    legend: {
                      position: "bottom"
                    }
                  },

                  cutout: "65%"
                }}
              />

          </div>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;