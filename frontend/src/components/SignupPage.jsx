// src/components/SignupPage.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./SignupPage.css";
import logo from "../assets/react.svg";

export default function SignupPage() {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    const fullName = e.target[0].value;
    const email = e.target[1].value;
    const password = e.target[2].value;

    try {
      const res = await fetch("http://localhost:5000/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fullName, email, password }), // ✅ Fixed: sending fullName
      });

      const data = await res.json();

      if (res.ok) {
        alert("Signup successful!");
        navigate("/");
      } else {
        alert(data.message || "Signup failed");
      }
    } catch (error) {
      console.error("Signup error:", error);
      alert("Something went wrong.");
    }
  };

  return (
    <div className="signup-page">
      <div className="signup-container">
        <img src={logo} alt="Ethil Canteen Logo" className="logo" />
        <h2 className="brand-name">Ethil Canteen</h2>

        <h1 className="welcome-text">Create an Account</h1>
        <p className="subtext">Sign up to get started</p>

        <form className="signup-form" onSubmit={handleSignup}>
          <input
            className="input-field"
            type="text"
            placeholder="Full Name"
            required
          />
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

          <button type="submit" className="signup-btn">
            Sign Up
          </button>

          <p className="login-text">
            Already have an account?{" "}
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                navigate("/");
              }}
            >
              Log in
            </a>
          </p>
        </form>
      </div>
    </div>
  );
}
