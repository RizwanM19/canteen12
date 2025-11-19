// src/components/MenuPage.jsx
import React, { useEffect, useState } from "react";
import Header from "./Header"; // ✅ Import the Header
import "./MenuPage.css";

export default function MenuPage() {
  const [items, setItems] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchItems = async () => {
      try {
        const res = await fetch("http://localhost:5000/items");
        const data = await res.json();
        setItems(data);
      } catch (err) {
        console.error("Error fetching items:", err);
        alert("❌ Failed to load menu items");
      }
    };

    fetchItems();
  }, []);

  const handleAddToCart = async (item) => {
    if (!token) {
      alert("⚠️ Please login to add items to your cart.");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/cart/add", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ itemId: item._id }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message);

      alert("✅ Item added to cart!");
    } catch (err) {
      console.error("Add to cart error:", err);
      alert("❌ Failed to add to cart.");
    }
  };

  const renderCategory = (categoryTitle, categoryKey) => {
    const categoryItems = items.filter((item) => item.category === categoryKey);
    if (categoryItems.length === 0) return null;

    return (
      <div className="menu-category" key={categoryKey}>
        <h2 className="category-title">{categoryTitle}</h2>
        <div className="menu-items">
          {categoryItems.map((item) => (
            <div className="menu-card" key={item._id}>
              <img src={item.image} alt={item.name} className="menu-img" />
              <h3 className="menu-name">{item.name}</h3>
              <p className="menu-price">₹ {item.price}</p>
              <button
                className="menu-add-btn"
                onClick={() => handleAddToCart(item)}
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <>
      <Header /> {/* ✅ Reusable Header across all pages */}
      <div className="menu-page">
        <h1 className="menu-title">CAFETERIA MENU</h1>
        {renderCategory("Veg Meals", "veg")}
        {renderCategory("Non-Veg Meals", "non-veg")}
        {renderCategory("Snacks", "snacks")}
        {renderCategory("Beverages", "beverages")}
      </div>
    </>
  );
}
