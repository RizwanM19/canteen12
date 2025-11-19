// src/components/AdminVegMeals.jsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./VegMeals.css";


export default function AdminNonVegMeals() {
  const [vegItems, setVegItems] = useState([]);
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchVegItems = async () => {
      try {
        const res = await fetch("http://localhost:5000/items?category=non-veg");
        const data = await res.json();
        setVegItems(data);
      } catch (err) {
        console.error("Failed to fetch veg items:", err);
        alert("Failed to load veg items");
      }
    };

    fetchVegItems();
  }, []);

  const handleDelete = async (itemId) => {
    if (!window.confirm("Are you sure you want to delete this item?")) return;
    try {
      const res = await fetch(`http://localhost:5000/items/${itemId}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (!res.ok) throw new Error("Delete failed");
      setVegItems((prev) => prev.filter((item) => item._id !== itemId));
    } catch (err) {
      console.error("Delete error:", err);
      alert("Failed to delete item");
    }
  };

  const handleUpdate = (itemId) => {
    navigate(`/update-item/${itemId}`);
  };

  return (
    <>
      <div className="veg-meals-container">
        <h1 className="veg-title" >Manage Non-Veg Meals</h1>

        <div className="veg-grid">
          {vegItems.map((item) => (
            <div className="veg-card" key={item._id}>
              <img src={item.image} alt={item.name} className="veg-img" />
              <h2 className="veg-name">{item.name}</h2>
              <p className="veg-price">₹ {item.price}</p>
              <div className="admin-actions">
                <button className="update-btn" onClick={() => handleUpdate(item._id)}>
                  Update
                </button>
                <button className="remove-btn" onClick={() => handleDelete(item._id)}>
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="add-btn-container">
          <button className="add-item-btn" onClick={() => navigate("/add-item")}>
            ➕ Add New Item
          </button>
        </div>
      </div>
    </>
  );
}
