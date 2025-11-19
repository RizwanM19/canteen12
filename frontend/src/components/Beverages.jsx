// src/components/Beverages.jsx
import React, { useEffect, useState } from "react";
import Header from "./Header";
import "./Beverages.css";

export default function Beverages() {
  const [beverageItems, setBeverageItems] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchBeverages = async () => {
      try {
        const res = await fetch("http://localhost:5000/items?category=beverages");
        const data = await res.json();
        setBeverageItems(data);
      } catch (err) {
        console.error("Error fetching beverages:", err);
        alert("❌ Failed to load beverages");
      }
    };

    fetchBeverages();
  }, []);

  const handleAddToCart = async (itemId) => {
    if (!token) {
      alert("⚠️ Please log in to add items to cart.");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/cart/add", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ itemId }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message);

      alert("✅ Added to cart!");
    } catch (err) {
      console.error("Add to cart error:", err);
      alert("❌ Failed to add to cart.");
    }
  };

  return (
    <div className="beverages-page">
      <Header /> {/* ✅ Header included */}
      <div className="beverages-container">
        <p className="beverages-subtitle">EXPLORE OUR REFRESHING</p>
        <h1 className="beverages-title">BEVERAGES</h1>
        <div className="beverages-grid">
          {beverageItems.map((item) => (
            <div className="beverages-card" key={item._id}>
              <img src={item.image} alt={item.name} className="beverages-img" />
              <h3 className="beverages-name">{item.name}</h3>
              <p className="beverages-price">₹ {item.price}</p>
              <button
                className="beverages-add-btn"
                onClick={() => handleAddToCart(item._id)}
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
