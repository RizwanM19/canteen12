// src/components/VegMeals.jsx
import React, { useEffect, useState } from "react";
import Header from "./Header";
import "./VegMeals.css";

export default function VegMeals() {
  const [vegItems, setVegItems] = useState([]);
  const token = localStorage.getItem("token");

  // Fetch veg items
  useEffect(() => {
    const fetchVegItems = async () => {
      try {
        const res = await fetch("http://localhost:5000/items?category=veg");
        const data = await res.json();
        setVegItems(data);
      } catch (err) {
        console.error("Failed to fetch veg items:", err);
        alert("Failed to load veg items");
      }
    };

    fetchVegItems();
  }, []);

  // Add to cart
  const handleAddToCart = async (itemId) => {
    if (!token) {
      alert("Please log in to add items to cart.");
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
      alert("❌ Failed to add item to cart");
    }
  };

  return (
    <>
        <Header />
    <div className="veg-meals-container">
      <h3 className="veg-subtitle">Explore Our Special</h3>
      <h1 className="veg-title">VEG MEALS</h1>

      <div className="veg-grid">
        {vegItems.map((item) => (
          <div className="veg-card" key={item._id}>
            <img src={item.image} alt={item.name} className="veg-img" />
            <h2 className="veg-name">{item.name}</h2>
            <p className="veg-price">₹ {item.price}</p>
            <button
              className="veg-add-btn"
              onClick={() => handleAddToCart(item._id)}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
    </>
  );
}
