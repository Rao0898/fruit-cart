/* ════════════════════════════════════════════════════
   Products Module — FreshCart
   ════════════════════════════════════════════════════ */
const Products = (() => {
  let allProducts = [];
  let currentCategory = "All";
  let searchQuery = "";

  const grid = document.getElementById("products-grid");
  const title = document.getElementById("products-title");
  const count = document.getElementById("product-count");
  const empty = document.getElementById("empty-state");
  const catBar = document.getElementById("categories-bar");
  const searchInput = document.getElementById("search-input");

  const CATEGORY_EMOJIS = {
    All: "🛍️",
    Fruits: "🍎",
    Vegetables: "🥦",
    Dairy: "🧀",
    Bakery: "🍞",
    Beverages: "🥤",
    Snacks: "🥜",
  };

  // ── Render Categories ───────────────────────────
  async function loadCategories() {
    const { categories } = await API.getCategories();
    catBar.innerHTML = categories
      .map(
        (cat) =>
          `<button class="category-chip${cat === currentCategory ? " active" : ""}" data-category="${cat}">
            <span class="chip-emoji">${CATEGORY_EMOJIS[cat] || "📦"}</span>${cat}
          </button>`
      )
      .join("");

    catBar.addEventListener("click", (e) => {
      const chip = e.target.closest(".category-chip");
      if (!chip) return;
      currentCategory = chip.dataset.category;
      catBar.querySelectorAll(".category-chip").forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      title.textContent = currentCategory === "All" ? "All Products" : currentCategory;
      loadProducts();
    });
  }

  // ── Render Products ─────────────────────────────
  async function loadProducts() {
    const params = {};
    if (currentCategory !== "All") params.category = currentCategory;
    if (searchQuery) params.search = searchQuery;

    const { products, total } = await API.getProducts(params);
    allProducts = products;
    count.textContent = `${total} item${total !== 1 ? "s" : ""}`;

    if (total === 0) {
      grid.innerHTML = "";
      grid.classList.add("hidden");
      empty.classList.remove("hidden");
      return;
    }

    empty.classList.add("hidden");
    grid.classList.remove("hidden");

    grid.innerHTML = products
      .map(
        (p, i) =>
          `<div class="product-card" style="animation-delay:${i * 0.05}s" data-id="${p.id}">
            <div class="card-visual" data-category="${p.category}">
              <span class="card-category">${p.category}</span>
              <span class="card-emoji">${p.emoji}</span>
            </div>
            <div class="card-body">
              <div class="card-name">${p.name}</div>
              <div class="card-desc">${p.description}</div>
              <div class="card-footer">
                <div class="card-price">$${p.price.toFixed(2)}<span class="card-unit">/${p.unit}</span></div>
                <button class="add-to-cart-btn" id="add-${p.id}" data-product-id="${p.id}">Add to Cart</button>
              </div>
            </div>
          </div>`
      )
      .join("");

    // Attach add-to-cart handlers
    grid.querySelectorAll(".add-to-cart-btn").forEach((btn) => {
      btn.addEventListener("click", async (e) => {
        e.stopPropagation();
        const productId = btn.dataset.productId;
        btn.classList.add("added");
        btn.textContent = "Added ✓";
        try {
          const { cart } = await API.addToCart(productId);
          Cart.updateUI(cart);
          showToast(`Added to cart!`);
        } catch (err) {
          showToast(err.message);
        }
        setTimeout(() => {
          btn.classList.remove("added");
          btn.textContent = "Add to Cart";
        }, 1200);
      });
    });
  }

  // ── Search ──────────────────────────────────────
  let searchTimer;
  searchInput.addEventListener("input", (e) => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      searchQuery = e.target.value.trim();
      loadProducts();
    }, 300);
  });

  return { loadCategories, loadProducts };
})();
