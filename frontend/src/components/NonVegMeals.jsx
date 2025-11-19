// src/components/NonVegMeals.jsx
import React, { useEffect, useState } from "react";
import Header from "./Header";
import "./NonVegMeals.css";

export default function NonVegMeals() {
  const [nonVegItems, setNonVegItems] = useState([]);
  const token = localStorage.getItem("token");

  // Fetch non-veg items from backend
  useEffect(() => {
    const fetchNonVegItems = async () => {
      try {
        const res = await fetch("http://localhost:5000/items?category=non-veg");
        const data = await res.json();
        setNonVegItems(data);
      } catch (error) {
        console.error("Error fetching non-veg items:", error);
        alert("Failed to load non-veg items");
      }
    };

    fetchNonVegItems();
  }, []);

  // Add to cart handler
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
      alert("❌ Failed to add to cart");
    }
  };

  return (
    <>
        <Header />
    <div className="nonveg-container">
      <h1 className="title">EXPLORE OUR SPECIAL</h1>
      <h2 className="subtitle">NON-VEG MEALS</h2>

      <div className="nonveg-grid">
        {nonVegItems.map((item) => (
          <div className="nonveg-card" key={item._id}>
            <img src={item.image} alt={item.name} className="nonveg-img" />
            <h3 className="nonveg-name">{item.name}</h3>
            <p className="nonveg-price">₹ {item.price}</p>
            <button
              className="nonveg-add-btn"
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
