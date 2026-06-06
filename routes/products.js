const express = require("express");
const router = express.Router();
const { products } = require("../data/seed");

// GET /api/products — list all, with optional ?category= and ?search=
router.get("/", (req, res) => {
  let result = [...products];
  const { category, search } = req.query;

  if (category && category !== "All") {
    result = result.filter((p) => p.category === category);
  }
  if (search) {
    const q = search.toLowerCase();
    result = result.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    );
  }

  res.json({ products: result, total: result.length });
});

// GET /api/products/categories — unique category list
router.get("/categories", (_req, res) => {
  const categories = [...new Set(products.map((p) => p.category))];
  res.json({ categories: ["All", ...categories] });
});

// GET /api/products/:id
router.get("/:id", (req, res) => {
  const product = products.find((p) => p.id === req.params.id);
  if (!product) return res.status(404).json({ error: "Product not found" });
  res.json({ product });
});

module.exports = router;
