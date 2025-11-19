const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");
const jwt = require("jsonwebtoken");

const User = require("./models/User");
const Item = require("./models/Item");
const Cart = require("./models/Cart");
const Order = require("./models/Order"); // ✅ NEW
const auth = require("./middleware/auth");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET;

app.use(cors({ origin: "http://localhost:5173", credentials: true }));
app.use(express.json());

mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ MongoDB error:", err));

// Auth Routes
app.post("/signup", async (req, res) => {
  const { fullName, email, password } = req.body;
  if (!fullName || !email || !password) return res.status(400).json({ message: "Please fill all fields" });

  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ message: "User already exists" });

    const user = new User({ fullName, email, password });
    await user.save();

    const token = jwt.sign({ userId: user._id }, JWT_SECRET, { expiresIn: "1d" });
    res.status(201).json({ token, user: { fullName: user.fullName, email: user.email } });
  } catch (error) {
    console.error("Signup Error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

app.post("/login", async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ message: "Please provide email and password" });

  try {
    const user = await User.findOne({ email });
    if (!user || !(await user.matchPassword(password))) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    const token = jwt.sign({ userId: user._id }, JWT_SECRET, { expiresIn: "1d" });
    res.status(200).json({ token, user: { fullName: user.fullName, email: user.email } });
  } catch (error) {
    console.error("Login Error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// Items
app.get("/items", async (req, res) => {
  const { category } = req.query;
  const filter = category ? { category: category.toLowerCase() } : {};
  try {
    const items = await Item.find(filter);
    res.json(items);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch items" });
  }
});

// Cart
app.get("/cart", auth, async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user.id }).populate("items.item");
    if (!cart) return res.json({ items: [] });
    res.json(cart);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch cart" });
  }
});

app.post("/cart/add", auth, async (req, res) => {
  const { itemId } = req.body;
  const userId = req.user.id;

  try {
    let cart = await Cart.findOne({ user: userId });
    if (!cart) cart = new Cart({ user: userId, items: [] });

    const existingItem = cart.items.find(entry => entry.item.toString() === itemId);
    if (existingItem) existingItem.quantity += 1;
    else cart.items.push({ item: itemId, quantity: 1 });

    cart.updatedAt = Date.now();
    await cart.save();
    res.status(200).json(cart);
  } catch (err) {
    res.status(500).json({ message: "Failed to add item to cart" });
  }
});

app.post("/cart/remove", auth, async (req, res) => {
  const { itemId } = req.body;
  try {
    const cart = await Cart.findOne({ user: req.user.id });
    if (!cart) return res.status(404).json({ message: "Cart not found" });
    cart.items = cart.items.filter(entry => entry.item.toString() !== itemId);
    cart.updatedAt = Date.now();
    await cart.save();
    res.status(200).json(cart);
  } catch (err) {
    res.status(500).json({ message: "Failed to remove item" });
  }
});

app.post("/cart/update", auth, async (req, res) => {
  const { itemId, quantity } = req.body;
  if (quantity < 1) return res.status(400).json({ message: "Quantity must be at least 1" });

  try {
    const cart = await Cart.findOne({ user: req.user.id });
    const cartItem = cart.items.find(entry => entry.item.toString() === itemId);
    cartItem.quantity = quantity;
    cart.updatedAt = Date.now();
    await cart.save();
    res.status(200).json(cart);
  } catch (err) {
    res.status(500).json({ message: "Failed to update cart" });
  }
});

// ✅ Place Order
app.post("/place-order", auth, async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user.id }).populate("items.item");
    if (!cart || cart.items.length === 0) return res.status(400).json({ message: "Cart is empty" });

    const order = new Order({
      user: req.user.id,
      items: cart.items,
      total: cart.items.reduce((sum, entry) => sum + entry.quantity * (entry.item.price || 0), 0),
    });

    await order.save();
    await Cart.findOneAndDelete({ user: req.user.id });

    res.status(201).json({ message: "Order placed", order });
  } catch (err) {
    res.status(500).json({ message: "Failed to place order" });
  }
});

// ✅ Admin Dashboard
app.get("/admin/dashboard", auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user || user.email !== "admin@gmail.com") return res.status(403).json({ message: "Access denied" });

    const users = await User.find({}, "email");
    const orders = await Order.find().populate("user").populate("items.item");

    const totalOrders = orders.length;
    const revenue = orders.reduce((sum, o) => sum + (o.total || 0), 0);

    const itemCount = {};
    orders.forEach(order => {
      order.items.forEach(entry => {
        const name = entry.item?.name;
        if (name) itemCount[name] = (itemCount[name] || 0) + entry.quantity;
      });
    });

    const popularItem = Object.entries(itemCount).sort((a, b) => b[1] - a[1])[0]?.[0] || "None";

    res.json({ totalOrders, revenue: parseFloat(revenue.toFixed(2)), popularItem, users, orders });
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch admin data" });
  }
});

app.post("/items", auth, async (req, res) => {
  const user = await User.findById(req.user.id);
  if (!user || user.email !== "admin@gmail.com") {
    return res.status(403).json({ message: "Access denied" });
  }

  const { name, price, image, category } = req.body;

  if (!name || !price || !image || !category) {
    return res.status(400).json({ message: "All fields are required" });
  }

  try {
    const item = new Item({
      name,
      price,
      image,
      category: category.toLowerCase(),
    });

    await item.save();
    res.status(201).json({ message: "Item added successfully", item });
  } catch (err) {
    console.error("Add item error:", err);
    res.status(500).json({ message: "Failed to add item" });
  }
});


app.put("/items/:id", auth, async (req, res) => {
  const user = await User.findById(req.user.id);
  if (!user || user.email !== "admin@gmail.com") {
    return res.status(403).json({ message: "Access denied" });
  }

  const { name, price, image, category } = req.body;

  try {
    const item = await Item.findByIdAndUpdate(
      req.params.id,
      { name, price, image, category: category.toLowerCase() },
      { new: true }
    );

    if (!item) return res.status(404).json({ message: "Item not found" });

    res.status(200).json({ message: "Item updated successfully", item });
  } catch (err) {
    console.error("Update item error:", err);
    res.status(500).json({ message: "Failed to update item" });
  }
});


app.delete("/items/:id", auth, async (req, res) => {
  const user = await User.findById(req.user.id);
  if (!user || user.email !== "admin@gmail.com") {
    return res.status(403).json({ message: "Access denied" });
  }

  try {
    await Item.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Item deleted successfully" });
  } catch (err) {
    console.error("Delete item error:", err);
    res.status(500).json({ message: "Failed to delete item" });
  }
});


app.get("/", (req, res) => res.send("✅ Server is running"));

app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
