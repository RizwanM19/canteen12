import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./ItemForm.css";

export default function ItemForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [form, setForm] = useState({
    name: "",
    price: "",
    image: "",
    category: "veg",
  });

  useEffect(() => {
    if (id) {
      fetch(`http://localhost:5000/items`)
        .then((res) => res.json())
        .then((data) => {
          const item = data.find((item) => item._id === id);
          if (item) {
            setForm({
              name: item.name,
              price: item.price,
              image: item.image,
              category: item.category,
            });
          }
        });
    }
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const method = id ? "PUT" : "POST";
    const url = id
      ? `http://localhost:5000/items/${id}`
      : `http://localhost:5000/items`;

    try {
      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error("Failed to save item");
      alert(id ? "✅ Item updated!" : "✅ Item added!");
      navigate(-1);
    } catch (err) {
      console.error("Save error:", err);
      alert("❌ Could not save item.");
    }
  };

  return (
    <div className="item-form-container">
      <h2>{id ? "Update Item" : "Add New Item"}</h2>
      <form onSubmit={handleSubmit} className="item-form">
        <input
          type="text"
          name="name"
          placeholder="Item Name"
          value={form.name}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="price"
          placeholder="Price"
          value={form.price}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="image"
          placeholder="Image URL"
          value={form.image}
          onChange={handleChange}
          required
        />
        <select name="category" value={form.category} onChange={handleChange}>
          <option value="veg">Veg</option>
          <option value="non-veg">Non-Veg</option>
          <option value="snacks">Snacks</option>
          <option value="beverages">Beverages</option>
        </select>
        <button type="submit">{id ? "Update Item" : "Add Item"}</button>
      </form>
    </div>
  );
}
