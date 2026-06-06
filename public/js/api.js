/* ════════════════════════════════════════════════════
   API Client — FreshCart
   ════════════════════════════════════════════════════ */
const API = {
  base: "/api",

  async _fetch(path, options = {}) {
    const res = await fetch(`${this.base}${path}`, {
      headers: { "Content-Type": "application/json" },
      ...options,
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Request failed");
    return data;
  },

  // ── Products ────────────────────────────────────
  async getProducts(params = {}) {
    const qs = new URLSearchParams(params).toString();
    return this._fetch(`/products${qs ? `?${qs}` : ""}`);
  },

  async getCategories() {
    return this._fetch("/products/categories");
  },

  // ── Cart ────────────────────────────────────────
  async getCart() {
    return this._fetch("/cart");
  },

  async addToCart(productId, quantity = 1) {
    return this._fetch("/cart/items", {
      method: "POST",
      body: JSON.stringify({ productId, quantity }),
    });
  },

  async updateCartItem(productId, quantity) {
    return this._fetch(`/cart/items/${productId}`, {
      method: "PUT",
      body: JSON.stringify({ quantity }),
    });
  },

  async removeFromCart(productId) {
    return this._fetch(`/cart/items/${productId}`, {
      method: "DELETE",
    });
  },

  async clearCart() {
    return this._fetch("/cart", { method: "DELETE" });
  },

  // ── Orders ──────────────────────────────────────
  async placeOrder(customer, cartItems) {
    return this._fetch("/orders", {
      method: "POST",
      body: JSON.stringify({ customer, cartItems }),
    });
  },
};
