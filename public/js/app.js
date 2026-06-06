/* ════════════════════════════════════════════════════
   App — FreshCart Main Module
   ════════════════════════════════════════════════════ */

// ── Toast helper ────────────────────────────────
function showToast(message) {
  const container = document.getElementById("toast-container");
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 2600);
}

// ── Checkout Module ─────────────────────────────
const Checkout = (() => {
  const modal = document.getElementById("checkout-modal");
  const overlay = document.getElementById("checkout-overlay");
  const closeBtn = document.getElementById("checkout-close");
  const form = document.getElementById("checkout-form");
  const itemsList = document.getElementById("checkout-items");
  const totalPrice = document.getElementById("checkout-total-price");
  const placeBtn = document.getElementById("place-order-btn");
  const spinner = document.getElementById("order-spinner");
  const btnText = placeBtn.querySelector(".btn-text");

  const confModal = document.getElementById("confirmation-modal");
  const confOverlay = document.getElementById("confirmation-overlay");
  const confOrderNum = document.getElementById("confirmation-order-num");
  const confDetails = document.getElementById("confirmation-details");
  const confClose = document.getElementById("confirmation-close");

  let currentCart = null;

  function open(cart) {
    currentCart = cart;
    renderCheckoutItems(cart);
    modal.classList.remove("hidden");
    overlay.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function close() {
    modal.classList.add("hidden");
    overlay.classList.add("hidden");
    document.body.style.overflow = "";
    form.reset();
  }

  function renderCheckoutItems(cart) {
    itemsList.innerHTML = cart.items
      .map(
        (item) =>
          `<div class="checkout-item">
            <div class="checkout-item-left">
              <span>${item.product?.emoji || "📦"}</span>
              <span>${item.product?.name || "Item"}</span>
              <span class="checkout-item-qty">× ${item.quantity}</span>
            </div>
            <span class="checkout-item-price">$${item.subtotal.toFixed(2)}</span>
          </div>`
      )
      .join("");

    totalPrice.textContent = `$${cart.total.toFixed(2)}`;
  }

  closeBtn.addEventListener("click", close);
  overlay.addEventListener("click", close);

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!currentCart || currentCart.items.length === 0) return;

    const customer = {
      name: document.getElementById("cust-name").value.trim(),
      phone: document.getElementById("cust-phone").value.trim(),
      address: document.getElementById("cust-address").value.trim(),
    };

    // Show loading
    btnText.style.opacity = "0";
    spinner.classList.remove("hidden");
    placeBtn.disabled = true;

    try {
      const cartItems = currentCart.items.map((i) => ({
        productId: i.productId,
        quantity: i.quantity,
      }));

      const { order } = await API.placeOrder(customer, cartItems);

      // Clear cart on server
      await API.clearCart();
      Cart.updateUI({ items: [], total: 0, itemCount: 0 });

      close();
      showConfirmation(order);
    } catch (err) {
      showToast("Order failed: " + err.message);
    } finally {
      btnText.style.opacity = "1";
      spinner.classList.add("hidden");
      placeBtn.disabled = false;
    }
  });

  function showConfirmation(order) {
    confOrderNum.textContent = `Order ${order.orderNumber}`;
    confDetails.innerHTML = `
      <div class="conf-row"><span class="conf-label">Items</span><span class="conf-value">${order.itemCount} item${order.itemCount !== 1 ? "s" : ""}</span></div>
      <div class="conf-row"><span class="conf-label">Total</span><span class="conf-value" style="color:var(--accent)">$${order.total.toFixed(2)}</span></div>
      <div class="conf-row"><span class="conf-label">Delivery to</span><span class="conf-value">${order.customer.name}</span></div>
      <div class="conf-row"><span class="conf-label">Status</span><span class="conf-value" style="color:var(--accent)">✓ Confirmed</span></div>
    `;
    confModal.classList.remove("hidden");
    confOverlay.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  confClose.addEventListener("click", () => {
    confModal.classList.add("hidden");
    confOverlay.classList.add("hidden");
    document.body.style.overflow = "";
  });

  confOverlay.addEventListener("click", () => {
    confModal.classList.add("hidden");
    confOverlay.classList.add("hidden");
    document.body.style.overflow = "";
  });

  return { open, close };
})();

// ── Initialize App ──────────────────────────────
document.addEventListener("DOMContentLoaded", async () => {
  // Load categories and products
  await Products.loadCategories();
  await Products.loadProducts();
  await Cart.refreshCart();

  // Hero CTA → scroll to products
  document.getElementById("hero-cta").addEventListener("click", () => {
    document.getElementById("products-section").scrollIntoView({ behavior: "smooth" });
  });

  // Logo → scroll to top
  document.getElementById("logo-link").addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});
