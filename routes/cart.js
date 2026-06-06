const express = require("express");
const router = express.Router();
const { v4: uuidv4 } = require("uuid");
const { products } = require("../data/seed");

// In-memory cart store (keyed by session/cart id)
const carts = new Map();
const DEFAULT_CART_ID = "default";

function getOrCreateCart(cartId = DEFAULT_CART_ID) {
  if (!carts.has(cartId)) {
    carts.set(cartId, {
      id: cartId,
      items: [],
      updatedAt: new Date().toISOString(),
    });
  }
  return carts.get(cartId);
}

function enrichCartItems(cart) {
  const enriched = cart.items.map((item) => {
    const product = products.find((p) => p.id === item.productId);
    return {
      ...item,
      product: product || null,
      subtotal: product ? +(product.price * item.quantity).toFixed(2) : 0,
    };
  });
  const total = enriched.reduce((sum, i) => sum + i.subtotal, 0);
  const itemCount = enriched.reduce((sum, i) => sum + i.quantity, 0);
  return {
    id: cart.id,
    items: enriched,
    itemCount,
    total: +total.toFixed(2),
    updatedAt: cart.updatedAt,
  };
}

// GET /api/cart
router.get("/", (_req, res) => {
  const cart = getOrCreateCart();
  res.json({ cart: enrichCartItems(cart) });
});

// POST /api/cart/items  { productId, quantity }
router.post("/items", (req, res) => {
  const { productId, quantity = 1 } = req.body;
  if (!productId) return res.status(400).json({ error: "productId required" });

  const product = products.find((p) => p.id === productId);
  if (!product) return res.status(404).json({ error: "Product not found" });
  if (!product.inStock) return res.status(400).json({ error: "Product out of stock" });

  const cart = getOrCreateCart();
  const existing = cart.items.find((i) => i.productId === productId);

  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.items.push({ productId, quantity, addedAt: new Date().toISOString() });
  }
  cart.updatedAt = new Date().toISOString();
  res.status(201).json({ cart: enrichCartItems(cart) });
});

// PUT /api/cart/items/:productId  { quantity }
router.put("/items/:productId", (req, res) => {
  const { productId } = req.params;
  const { quantity } = req.body;

  if (quantity == null || quantity < 0)
    return res.status(400).json({ error: "Valid quantity required" });

  const cart = getOrCreateCart();
  const idx = cart.items.findIndex((i) => i.productId === productId);
  if (idx === -1) return res.status(404).json({ error: "Item not in cart" });

  if (quantity === 0) {
    cart.items.splice(idx, 1);
  } else {
    cart.items[idx].quantity = quantity;
  }
  cart.updatedAt = new Date().toISOString();
  res.json({ cart: enrichCartItems(cart) });
});

// DELETE /api/cart/items/:productId
router.delete("/items/:productId", (req, res) => {
  const cart = getOrCreateCart();
  cart.items = cart.items.filter((i) => i.productId !== req.params.productId);
  cart.updatedAt = new Date().toISOString();
  res.json({ cart: enrichCartItems(cart) });
});

// DELETE /api/cart
router.delete("/", (_req, res) => {
  const cart = getOrCreateCart();
  cart.items = [];
  cart.updatedAt = new Date().toISOString();
  res.json({ cart: enrichCartItems(cart) });
});

module.exports = router;
