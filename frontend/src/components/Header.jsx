// src/components/Header.jsx
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Header.css"; // Create a separate CSS file if needed

export default function Header() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <header className="header">
      <div className="logo">Ethil Canteen</div>
      <nav className="nav-links">
        <Link to="/home">Home</Link>
        <Link to="/menu">Menu</Link>
        <Link to="/order">Orders</Link>
        <button onClick={handleLogout} className="logout-btn">
          Logout
        </button>
      </nav>
    </header>
  );
}
