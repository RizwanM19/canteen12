import React, { useEffect, useState } from "react";
import "./AdminDashboard.css";
import { useNavigate } from "react-router-dom";

export default function AdminDashboard() {
  const [totalOrders, setTotalOrders] = useState(0);
  const [revenue, setRevenue] = useState(0);
  const [popularItem, setPopularItem] = useState("");
  const [users, setUsers] = useState([]);
  const [orders, setOrders] = useState([]);
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const res = await fetch("http://localhost:5000/admin/dashboard", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) {
        throw new Error("Failed to fetch admin dashboard data");
      }

      const data = await res.json();
      console.log("Admin Data:", data);
      setTotalOrders(data.totalOrders);
      setRevenue(Number(data.revenue));
      setPopularItem(data.popularItem);
      setUsers(data.users || []);
      setOrders(data.orders || []);
    } catch (error) {
      console.error("Failed to load admin data:", error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="admin-dashboard">
      <aside className="sidebar">
        <div className="logo"> Ethil Canteen</div>
        <ul>
          <li>Dashboard</li>
        </ul>
      </aside>

      <main className="dashboard-main">
        <header className="dashboard-header">
          <div>Admin</div>
          <button onClick={handleLogout}>Logout</button>
        </header>

        <h2 className="section-title">Dashboard</h2>

        <div className="metrics">
          <div className="card1">
            <p>Total Orders</p>
            <h3>{totalOrders}</h3>
          </div>
          <div className="card1">
            <p>Revenue</p>
            <h3>₹ {Number(revenue).toFixed(2)}</h3>
          </div>
          <div className="card1">
            <p>Popular Item</p>
            <h3>{popularItem}</h3>
          </div>
        </div>

        <div className="menu-manage">
          <h3>Manage Menu</h3>
          <div className="menu-categories">
            {["Veg", "Non-Veg", "Snacks", "Beverages"].map((cat) => (
              <div className="menu-row" key={cat}>
                <span>{cat}</span>
                <button onClick={() => navigate(`/${cat.toLowerCase()}-adminmeals`)}>
                  Edit
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="orders-section">
          <h3>Recent Orders</h3>
          <table className="orders-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>User</th>
                <th>Items</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {orders && orders.length > 0 ? (
                orders.map((order) => (
                  <tr key={order._id}>
                    <td>#{order._id.slice(-5)}</td>
                    <td>{order.user?.email || "Unknown"}</td>
                    <td>
                      {order.items && order.items.length > 0 ? (
                        <ol>
                          {order.items.map((entry, idx) => (
                            <li key={idx}>
                              {entry.item?.name || "Unknown"} × {entry.quantity}
                            </li>
                          ))}
                        </ol>
                      ) : (
                        "No items"
                      )}
                    </td>
                    <td>
                      <span
                        className={`status ${order.status
                          ?.toLowerCase()
                          .replace(/\s+/g, "-")}`}
                      >
                        {order.status || "Pending"}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4">No orders found</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="users-section">
          <h3>Users</h3>
          <div className="user-list">
            {users.map((user) => (
              <div className="user-row" key={user._id}>
                <span>{user.email}</span>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
