// src/components/Snacks.jsx
import React, { useEffect, useState } from "react";
import Header from "./Header";
import "./Snacks.css";

export default function Snacks() {
  const [snackItems, setSnackItems] = useState([]);
  const token = localStorage.getItem("token");

  // Fetch snack items
  useEffect(() => {
    const fetchSnacks = async () => {
      try {
        const res = await fetch("http://localhost:5000/items?category=snacks");
        const data = await res.json();
        setSnackItems(data);
      } catch (err) {
        console.error("Error fetching snacks:", err);
        alert("❌ Failed to load snack items");
      }
    };

    fetchSnacks();
  }, []);

  // Add to Cart handler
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
      alert("❌ Failed to add to cart");
    }
  };

  return (
    <>
    <Header />
    <div className="snacks-page">
      <h1 className="snacks-title">EXPLORE OUR SPECIAL</h1>
      <h2 className="snacks-heading">SNACKS</h2>
      <div className="snack-grid">
        {snackItems.map((item) => (
          <div className="snack-card" key={item._id}>
            <img src={item.image} alt={item.name} className="snack-img" />
            <h3 className="snack-name">{item.name}</h3>
            <p className="snack-price">₹ {item.price}</p>
            <button
              className="snack-add-btn"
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
