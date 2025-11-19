""// src/components/LoginPage.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./LoginPage.css";
import logo from "../assets/react.svg"; // replace with your real logo if needed

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    const email = e.target[0].value;
    const password = e.target[1].value;

    try {
      const res = await fetch("http://localhost:5000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (res.ok) {
        alert("✅ Login successful!");
        localStorage.setItem("token", data.token); // Optional: store token

        // Redirect based on email
        if (email === "admin@gmail.com") {
          navigate("/admin");
        } else {
          navigate("/home");
        }
      } else {
        alert(data.message || "❌ Login failed");
      }
    } catch (error) {
      console.error("Login error:", error);
      alert("⚠️ Something went wrong.");
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <img src={logo} alt="Ethil Canteen Logo" className="logo" />
        <h2 className="brand-name">Ethil Canteen</h2>

        <h1 className="welcome-text">Welcome Back!</h1>
        <p className="subtext">Please Login to Your Account</p>

        <form className="login-form" onSubmit={handleLogin}>
          <input
            className="input-field"
            type="email"
            placeholder="Email address"
            required
          />
          <div className="password-wrapper">
            <input
              className="input-field"
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              required
            />
            <span
              className="toggle-password"
              onClick={() => setShowPassword(!showPassword)}
            >
              👁️
            </span>
          </div>

          <div className="options">
            <label htmlFor="remember">
              <input type="checkbox" id="remember" /> Remember me
            </label>
            <span className="forgot-password">Forgot password?</span>
          </div>

          <button type="submit" className="login-btn">
            Log In
          </button>

          <p className="signup-text">
            Don’t have an account? {" "}
            <a className="signup-link" onClick={() => navigate("/signup")}>Sign up</a>
          </p>
        </form>
      </div>
    </div>
  );
}
