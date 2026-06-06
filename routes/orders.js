const express = require("express");
const router = express.Router();
const { v4: uuidv4 } = require("uuid");
const { products } = require("../data/seed");

// In-memory orders store
const orders = [];

// POST /api/orders  { customer: { name, address, phone }, cartItems }
router.post("/", (req, res) => {
  const { customer, cartItems } = req.body;

  if (!customer || !customer.name || !customer.address || !customer.phone) {
    return res.status(400).json({ error: "Customer name, address, and phone are required" });
  }
  if (!cartItems || !Array.isArray(cartItems) || cartItems.length === 0) {
    return res.status(400).json({ error: "Cart cannot be empty" });
  }

  // Build order snapshot
  const orderItems = cartItems.map((item) => {
    const product = products.find((p) => p.id === item.productId);
    return {
      productId: item.productId,
      name: product ? product.name : "Unknown",
      emoji: product ? product.emoji : "📦",
      price: product ? product.price : 0,
      quantity: item.quantity,
      subtotal: product ? +(product.price * item.quantity).toFixed(2) : 0,
    };
  });

  const total = orderItems.reduce((sum, i) => sum + i.subtotal, 0);

  const order = {
    id: uuidv4(),
    orderNumber: `FC-${Date.now().toString(36).toUpperCase()}`,
    customer,
    items: orderItems,
    itemCount: orderItems.reduce((s, i) => s + i.quantity, 0),
    total: +total.toFixed(2),
    status: "confirmed",
    createdAt: new Date().toISOString(),
  };

  orders.push(order);
  res.status(201).json({ order });
});

// GET /api/orders
router.get("/", (_req, res) => {
  res.json({ orders: orders.slice().reverse() });
});

// GET /api/orders/:id
router.get("/:id", (req, res) => {
  const order = orders.find((o) => o.id === req.params.id);
  if (!order) return res.status(404).json({ error: "Order not found" });
  res.json({ order });
});

module.exports = router;
