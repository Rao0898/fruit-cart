# 🛒 FreshCart — Premium Grocery Shopping App

A full-stack, single-page grocery shopping web application built with **Node.js**, **Express**, and **vanilla JavaScript**. Browse products by category, search in real time, manage a cart, and place orders — all wrapped in a polished, responsive UI.

---

## ✨ Features

- **Product Catalog** — 24 products across 6 categories (Fruits, Vegetables, Dairy, Bakery, Beverages, Snacks)
- **Category Filtering** — One-click category chips to filter the product grid
- **Real-time Search** — Debounced search across product names, descriptions, and categories
- **Shopping Cart** — Slide-out cart drawer with add / remove / update quantity controls
- **Checkout Flow** — Modal form for delivery details with order summary
- **Order Confirmation** — Animated confirmation modal with order number and details
- **Toast Notifications** — Non-intrusive feedback on cart actions
- **Responsive Design** — Looks great on desktop, tablet, and mobile
- **Smooth Animations** — Staggered card entrance, floating hero emojis, micro-interactions

---

## 🛠️ Tech Stack

| Layer      | Technology                          |
| ---------- | ----------------------------------- |
| Runtime    | Node.js                             |
| Server     | Express 4                           |
| Frontend   | Vanilla HTML / CSS / JavaScript     |
| Typography | Google Fonts (Inter)                |
| IDs        | uuid v9                             |
| CORS       | cors middleware                     |
| Storage    | In-memory (resets on server restart) |

---

## 📁 Project Structure

```
groceries-web/
├── data/
│   └── seed.js              # Product seed data (24 items)
├── node_modules/             # Installed dependencies
├── public/                   # Static frontend assets
│   ├── css/
│   │   └── styles.css        # All styles (28 KB)
│   ├── js/
│   │   ├── api.js            # API client (fetch wrapper)
│   │   ├── app.js            # App init, checkout & confirmation logic
│   │   ├── cart.js           # Cart drawer module
│   │   └── products.js       # Product grid & category rendering
│   └── index.html            # Single-page shell
├── routes/
│   ├── cart.js               # Cart API routes
│   ├── orders.js             # Orders API routes
│   └── products.js           # Products API routes
├── package.json              # Project metadata & scripts
├── package-lock.json         # Dependency lock file
├── server.js                 # Express server entry point
└── README.md                 # ← You are here
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** v16 or later — [download here](https://nodejs.org/)
- **npm** (comes bundled with Node.js)

### Installation

```bash
# 1. Clone the repository (or navigate to the project folder)
cd groceries-web

# 2. Install dependencies
npm install
```

### Running the App

```bash
# Start the server
npm start
```

Or, using the dev script (equivalent):

```bash
npm run dev
```

The server will start and you'll see:

```
  🛒  FreshCart is running!
  🌐  http://localhost:3000
```

Open **http://localhost:3000** in your browser to start shopping!

### Custom Port

To run on a different port, set the `PORT` environment variable:

```bash
# PowerShell
$env:PORT=4000; npm start

# Bash / macOS / Linux
PORT=4000 npm start
```

---

## 🔌 API Endpoints

### Products

| Method | Endpoint                     | Description                                |
| ------ | ---------------------------- | ------------------------------------------ |
| GET    | `/api/products`              | List all products (supports `?category=` and `?search=` query params) |
| GET    | `/api/products/categories`   | Get unique category list                   |
| GET    | `/api/products/:id`          | Get a single product by ID                 |

### Cart

| Method | Endpoint                     | Description                                |
| ------ | ---------------------------- | ------------------------------------------ |
| GET    | `/api/cart`                  | Get current cart                           |
| POST   | `/api/cart/items`            | Add item — body: `{ productId, quantity }` |
| PUT    | `/api/cart/items/:productId` | Update quantity — body: `{ quantity }`     |
| DELETE | `/api/cart/items/:productId` | Remove a single item                       |
| DELETE | `/api/cart`                  | Clear entire cart                           |

### Orders

| Method | Endpoint           | Description                                                            |
| ------ | ------------------ | ---------------------------------------------------------------------- |
| POST   | `/api/orders`      | Place order — body: `{ customer: { name, address, phone }, cartItems }` |
| GET    | `/api/orders`      | List all orders (newest first)                                         |
| GET    | `/api/orders/:id`  | Get a single order by ID                                               |

---

## 📝 Notes

- All data is stored **in-memory** — restarting the server resets products, cart, and orders.
- The frontend is a **single-page application** served as static files from the `public/` directory.
- SPA fallback is configured: any non-API route returns `index.html`.
- Free delivery is applied to all orders.

---

## 👤 Author

**Muhammad Ahmed**

---

## 📄 License

This project is open source and available for personal and educational use.
