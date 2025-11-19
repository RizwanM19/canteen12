// src/components/Home.jsx
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Home.css";



export default function Home() {
  const navigate = useNavigate();

  const handleCardClick = (category) => {
    navigate(`/${category}-meals`);
  };

  const handleLogout = () => {
    // Optional: clear token or session
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="home-container">
      <header className="header">
        <div className="logo">Ethil Canteen</div>
        <nav className="nav-links">
          <Link to="/home">Home</Link>
          <Link to="/menu">Menu</Link>
          <Link to="/order">Orders</Link>
          <button onClick={handleLogout} className="logout-btn">Logout</button>
        </nav>
      </header>

      <section className="hero">
        <div className="hero-text">
          <p className="tagline">TASTE OF ETHIL</p>
          <h1>Fresh, Fast and Delicious</h1>
          <button className="shop-button" onClick={() => navigate("/menu")}>
            Shop Now
          </button>
        </div>
      </section>

      <section className="top-items">
        <h2>Top Picks</h2>
        <div className="item-cards">
          <div className="card" onClick={() => handleCardClick("veg")}>
            <img
              src="https://karanfoodfanatic.com/wp-content/uploads/2017/04/chicken-thali.jpg"
              alt="Veg"
            />
            <p>Veg Meals</p>
          </div>
          <div className="card" onClick={() => handleCardClick("non-veg")}>
            <img
              src="https://b.zmtcdn.com/data/pictures/chains/1/21281031/04e2a1d2f99b966d4c9e5e08da897213.jpg?fit=around|960:500&crop=960:500;*,*"
              alt="Non-Veg"
            />
            <p>Non-Veg Meals</p>
          </div>
          <div className="card" onClick={() => handleCardClick("snacks")}>
            <img
              src="https://img.freepik.com/free-photo/deep-fried-samosas-with-spicy-chicken-filling-generated-by-ai_188544-38731.jpg?semt=ais_items_boosted&w=740"
              alt="Snacks"
            />
            <p>Snacks</p>
          </div>
          <div className="card" onClick={() => handleCardClick("beverages")}>
            <img
              src="https://pics.craiyon.com/2025-06-09/VZzfvZpxQw62uySChwb3tg.webp"
              alt="Beverages"
            />
            <p>Beverages</p>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-columns">
          <div>
            <h4>Quick Links</h4>
            <p>Home</p>
            <p>Menu</p>
            <p>Contact</p>
          </div>
          <div>
            <h4>Contact</h4>
            <p>ethilcanteen@college.com</p>
            <p>+91 9876543210</p>
          </div>
          <div>
            <h4>Follow Us</h4>
            <p>Instagram</p>
            <p>Facebook</p>
          </div>
        </div>
        <div className="address">
          &copy; 2025 Ethil Canteen, XYZ College, India
        </div>
      </footer>
    </div>
  );
}
