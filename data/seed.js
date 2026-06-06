const products = [
  // Fruits
  { id: "f1", name: "Organic Bananas", category: "Fruits", price: 1.29, unit: "bunch", emoji: "🍌", description: "Sweet and perfectly ripened organic bananas. Rich in potassium.", inStock: true },
  { id: "f2", name: "Red Apples", category: "Fruits", price: 3.49, unit: "lb", emoji: "🍎", description: "Crisp and juicy red delicious apples. Perfect for snacking.", inStock: true },
  { id: "f3", name: "Strawberries", category: "Fruits", price: 4.99, unit: "pack", emoji: "🍓", description: "Fresh, plump strawberries bursting with flavor.", inStock: true },
  { id: "f4", name: "Avocados", category: "Fruits", price: 2.49, unit: "each", emoji: "🥑", description: "Perfectly ripe Hass avocados. Great for toast and salads.", inStock: true },
  { id: "f5", name: "Blueberries", category: "Fruits", price: 5.99, unit: "pack", emoji: "🫐", description: "Antioxidant-rich premium blueberries. Sweet and tangy.", inStock: true },

  // Vegetables
  { id: "v1", name: "Baby Spinach", category: "Vegetables", price: 3.99, unit: "bag", emoji: "🥬", description: "Tender baby spinach leaves, pre-washed and ready to eat.", inStock: true },
  { id: "v2", name: "Roma Tomatoes", category: "Vegetables", price: 2.99, unit: "lb", emoji: "🍅", description: "Vine-ripened Roma tomatoes. Perfect for sauces and salads.", inStock: true },
  { id: "v3", name: "Sweet Corn", category: "Vegetables", price: 0.99, unit: "ear", emoji: "🌽", description: "Golden sweet corn on the cob. Farm-fresh flavor.", inStock: true },
  { id: "v4", name: "Bell Peppers", category: "Vegetables", price: 1.79, unit: "each", emoji: "🫑", description: "Colorful bell peppers — red, yellow, and green mix.", inStock: true },
  { id: "v5", name: "Carrots", category: "Vegetables", price: 1.49, unit: "bag", emoji: "🥕", description: "Crunchy organic carrots. Great for snacking and cooking.", inStock: true },

  // Dairy
  { id: "d1", name: "Whole Milk", category: "Dairy", price: 4.29, unit: "gallon", emoji: "🥛", description: "Farm-fresh whole milk. Creamy and nutritious.", inStock: true },
  { id: "d2", name: "Greek Yogurt", category: "Dairy", price: 5.49, unit: "tub", emoji: "🍶", description: "Thick and creamy Greek yogurt. High in protein.", inStock: true },
  { id: "d3", name: "Cheddar Cheese", category: "Dairy", price: 6.99, unit: "block", emoji: "🧀", description: "Sharp aged cheddar cheese. Perfect for sandwiches.", inStock: true },
  { id: "d4", name: "Free-Range Eggs", category: "Dairy", price: 5.99, unit: "dozen", emoji: "🥚", description: "Pasture-raised free-range eggs. Rich golden yolks.", inStock: true },

  // Bakery
  { id: "b1", name: "Sourdough Bread", category: "Bakery", price: 5.49, unit: "loaf", emoji: "🍞", description: "Artisan sourdough bread with a crispy crust.", inStock: true },
  { id: "b2", name: "Croissants", category: "Bakery", price: 4.99, unit: "pack of 4", emoji: "🥐", description: "Buttery, flaky French croissants. Baked fresh daily.", inStock: true },
  { id: "b3", name: "Bagels", category: "Bakery", price: 3.99, unit: "pack of 6", emoji: "🥯", description: "Classic New York-style bagels. Everything flavor.", inStock: true },

  // Beverages
  { id: "bv1", name: "Orange Juice", category: "Beverages", price: 6.49, unit: "bottle", emoji: "🍊", description: "Fresh-squeezed premium orange juice. No pulp.", inStock: true },
  { id: "bv2", name: "Sparkling Water", category: "Beverages", price: 4.99, unit: "12-pack", emoji: "💧", description: "Naturally carbonated mineral water. Refreshing.", inStock: true },
  { id: "bv3", name: "Green Tea", category: "Beverages", price: 7.99, unit: "box", emoji: "🍵", description: "Premium Japanese matcha green tea bags.", inStock: true },

  // Snacks
  { id: "s1", name: "Mixed Nuts", category: "Snacks", price: 8.99, unit: "bag", emoji: "🥜", description: "Roasted and salted premium mixed nuts.", inStock: true },
  { id: "s2", name: "Dark Chocolate", category: "Snacks", price: 4.49, unit: "bar", emoji: "🍫", description: "72% cacao single-origin dark chocolate bar.", inStock: true },
  { id: "s3", name: "Granola Bars", category: "Snacks", price: 5.99, unit: "box", emoji: "🍪", description: "Crunchy oat and honey granola bars. Pack of 8.", inStock: true },
];

module.exports = { products };
