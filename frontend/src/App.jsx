// src/App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LoginPage from "./components/LoginPage";
import SignupPage from "./components/SignupPage";
import Home from "./components/Home";
import VegMeals from "./components/VegMeals";
import NonVegMeals from "./components/NonVegMeals";
import Snacks from "./components/Snacks";
import Beverages from "./components/Beverages";
import MenuPage from "./components/MenuPage";
import OrderPage from "./components/OrderPage";
import AdminDashboard from "./components/AdminDashboard";
import AdminVegMeals from "./components/AdminVegMeals";
import AdminNonVegMeals from "./components/AdminNonVegMeals";
import AdminSnacks from "./components/AdminSnacks";
import AdminBeverages from "./components/AdminBeverages";
import ItemForm from "./components/ItemForm";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/home" element={<Home />} />
        <Route path="/veg-meals" element={<VegMeals />} />
        <Route path="/non-veg-meals" element={<NonVegMeals />} />
        <Route path="/snacks-meals" element={<Snacks />} />
        <Route path="/beverages-meals" element={<Beverages />} />
        <Route path="/menu" element={<MenuPage />} />
        <Route path="/order" element={<OrderPage />} />
        <Route path="/veg-adminmeals" element={<AdminVegMeals />} />
        <Route path="/non-veg-adminmeals" element={<AdminNonVegMeals />} />
        <Route path="/snacks-adminmeals" element={<AdminSnacks />} />
        <Route path="/beverages-adminmeals" element={<AdminBeverages />} />
        <Route path="/add-item" element={<ItemForm />} />
        <Route path="/update-item/:id" element={<ItemForm />} />
        

      </Routes>
    </Router>
  );
}

export default App;
