/* ════════════════════════════════════════════════════
   Cart Module — FreshCart
   ════════════════════════════════════════════════════ */
const Cart = (() => {
  let cartData = { items: [], total: 0, itemCount: 0 };

  const drawer = document.getElementById("cart-drawer");
  const overlay = document.getElementById("cart-overlay");
  const badge = document.getElementById("cart-badge");
  const itemsEl = document.getElementById("cart-items");
  const emptyEl = document.getElementById("cart-empty");
  const footerEl = document.getElementById("cart-footer");
  const subtotalEl = document.getElementById("cart-subtotal");
  const totalEl = document.getElementById("cart-total");
  const toggleBtn = document.getElementById("cart-toggle");
  const closeBtn = document.getElementById("cart-close");
  const clearBtn = document.getElementById("clear-cart-btn");
  const checkoutBtn = document.getElementById("checkout-btn");
  const emptyShopBtn = document.getElementById("cart-empty-shop");

  // ── Open / Close ────────────────────────────────
  function open() {
    drawer.classList.remove("hidden");
    overlay.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function close() {
    drawer.classList.add("hidden");
    overlay.classList.add("hidden");
    document.body.style.overflow = "";
  }

  toggleBtn.addEventListener("click", () => { open(); refreshCart(); });
  closeBtn.addEventListener("click", close);
  overlay.addEventListener("click", close);
  emptyShopBtn.addEventListener("click", () => {
    close();
    document.getElementById("products-section").scrollIntoView({ behavior: "smooth" });
  });

  // ── Clear Cart ──────────────────────────────────
  clearBtn.addEventListener("click", async () => {
    const { cart } = await API.clearCart();
    updateUI(cart);
    showToast("Cart cleared");
  });

  // ── Checkout ────────────────────────────────────
  checkoutBtn.addEventListener("click", () => {
    if (cartData.itemCount === 0) return;
    close();
    Checkout.open(cartData);
  });

  // ── Fetch fresh cart ────────────────────────────
  async function refreshCart() {
    try {
      const { cart } = await API.getCart();
      updateUI(cart);
    } catch (e) {
      console.error("Cart fetch failed", e);
    }
  }

  // ── Update cart UI ──────────────────────────────
  function updateUI(cart) {
    cartData = cart;

    // Badge
    badge.textContent = cart.itemCount;
    badge.classList.remove("bump");
    void badge.offsetWidth; // trigger reflow
    badge.classList.add("bump");

    if (cart.items.length === 0) {
      itemsEl.classList.add("hidden");
      emptyEl.classList.remove("hidden");
      footerEl.classList.add("hidden");
      return;
    }

    emptyEl.classList.add("hidden");
    itemsEl.classList.remove("hidden");
    footerEl.classList.remove("hidden");

    itemsEl.innerHTML = cart.items
      .map(
        (item) =>
          `<div class="cart-item" data-product-id="${item.productId}">
            <div class="cart-item-emoji">${item.product?.emoji || "📦"}</div>
            <div class="cart-item-info">
              <div class="cart-item-name">${item.product?.name || "Unknown"}</div>
              <div class="cart-item-price">$${item.product?.price.toFixed(2) || "0.00"} × ${item.quantity}</div>
            </div>
            <div class="cart-item-subtotal">$${item.subtotal.toFixed(2)}</div>
            <div class="cart-item-controls">
              <button class="qty-btn qty-minus" data-pid="${item.productId}" data-qty="${item.quantity}">−</button>
              <span class="qty-value">${item.quantity}</span>
              <button class="qty-btn qty-plus" data-pid="${item.productId}" data-qty="${item.quantity}">+</button>
              <button class="remove-item-btn" data-pid="${item.productId}" title="Remove">×</button>
            </div>
          </div>`
      )
      .join("");

    subtotalEl.textContent = `$${cart.total.toFixed(2)}`;
    totalEl.textContent = `$${cart.total.toFixed(2)}`;

    // Attach handlers
    itemsEl.querySelectorAll(".qty-minus").forEach((btn) =>
      btn.addEventListener("click", async () => {
        const newQty = parseInt(btn.dataset.qty) - 1;
        if (newQty <= 0) {
          const { cart: c } = await API.removeFromCart(btn.dataset.pid);
          updateUI(c);
        } else {
          const { cart: c } = await API.updateCartItem(btn.dataset.pid, newQty);
          updateUI(c);
        }
      })
    );

    itemsEl.querySelectorAll(".qty-plus").forEach((btn) =>
      btn.addEventListener("click", async () => {
        const newQty = parseInt(btn.dataset.qty) + 1;
        const { cart: c } = await API.updateCartItem(btn.dataset.pid, newQty);
        updateUI(c);
      })
    );

    itemsEl.querySelectorAll(".remove-item-btn").forEach((btn) =>
      btn.addEventListener("click", async () => {
        const { cart: c } = await API.removeFromCart(btn.dataset.pid);
        updateUI(c);
        showToast("Item removed");
      })
    );
  }

  // ── Public API ──────────────────────────────────
  return { open, close, refreshCart, updateUI, getData: () => cartData };
})();
