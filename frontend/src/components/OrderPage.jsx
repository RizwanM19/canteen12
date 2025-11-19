import React, { useEffect, useState } from "react";
import Header from "./Header";
import "./OrderPage.css";

export default function OrderPage() {
  const [cartItems, setCartItems] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (token) fetchCart();
    else alert("You must be logged in to view your cart.");
  }, []);

  const fetchCart = async () => {
    try {
      const res = await fetch("http://localhost:5000/cart", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setCartItems(
        data.items.map((entry) => ({
          _id: entry.item._id,
          name: entry.item.name,
          price: entry.item.price,
          image: entry.item.image,
          quantity: entry.quantity,
        }))
      );
    } catch (err) {
      console.log(err);
      alert("Failed to load cart");
    }
  };

  const updateCartItem = async (itemId, newQuantity) => {
    try {
      const url = newQuantity < 1 ? "/cart/remove" : "/cart/update";
      await fetch(`http://localhost:5000${url}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(newQuantity < 1 ? { itemId } : { itemId, quantity: newQuantity }),
      });
      fetchCart();
    } catch (err) {
      console.log(err);
      alert("Failed to update cart");
    }
  };

  const placeOrder = async () => {
    try {
      const res = await fetch("http://localhost:5000/place-order", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const result = await res.json();
      if (res.ok) {
        alert("Order placed successfully!");
        setCartItems([]);
      } else {
        alert(result.message);
      }
    } catch (err) {
      console.log(err);
      alert("Order failed");
    }
  };

  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  return (
    <>
      <Header />
      <div className="order-container">
        <div className="cart-section">
          {cartItems.length === 0 ? (
            <p className="empty-cart">Your cart is empty.</p>
          ) : (
            cartItems.map((item) => (
              <div key={item._id} className="cart-item">
                <img src={item.image} alt={item.name} className="item-image" />
                <div className="item-details">
                  <h3>{item.name}</h3>
                  <p>₹{item.price}</p>
                </div>
                <div className="quantity-control">
                  <button onClick={() => updateCartItem(item._id, item.quantity - 1)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateCartItem(item._id, item.quantity + 1)}>+</button>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="summary-section">
          <h2>Order Summary</h2>
          <p className="subtotal">Subtotal: ₹{subtotal.toFixed(2)}</p>
          <button
            className="place-order-btn"
            disabled={cartItems.length === 0}
            onClick={placeOrder}
          >
            Place Order
          </button>
        </div>
      </div>
    </>
  );
}
