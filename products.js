// products.js — Shared product data for Sandeep Garments
// Edit this file or use admin.html to manage products, pricing & stock.

const PRODUCTS = [
  { id: 1,  name: "Men's Cotton Kurta",         category: "mens",    price: 220,  moq: 24, stock: 480,  unit: "piece", img: "👔", featured: true  },
  { id: 2,  name: "Men's Formal Shirt",          category: "mens",    price: 310,  moq: 12, stock: 360,  unit: "piece", img: "👔", featured: false },
  { id: 3,  name: "Men's Casual Trousers",       category: "mens",    price: 280,  moq: 12, stock: 200,  unit: "piece", img: "👖", featured: false },
  { id: 4,  name: "Women's Kurti Set",           category: "womens",  price: 380,  moq: 12, stock: 300,  unit: "piece", img: "👗", featured: true  },
  { id: 5,  name: "Women's Salwar Suit",         category: "womens",  price: 520,  moq: 10, stock: 150,  unit: "piece", img: "🥻", featured: false },
  { id: 6,  name: "Women's Printed Saree",       category: "womens",  price: 450,  moq: 10, stock: 0,    unit: "piece", img: "🥻", featured: false },
  { id: 7,  name: "Kids' T-Shirt (2–12 yrs)",   category: "kids",    price: 130,  moq: 24, stock: 600,  unit: "piece", img: "👕", featured: false },
  { id: 8,  name: "Kids' Ethnic Set",            category: "kids",    price: 290,  moq: 12, stock: 80,   unit: "piece", img: "🧒", featured: false },
  { id: 9,  name: "Cotton Fabric (per metre)",   category: "fabrics", price: 85,   moq: 50, stock: 2000, unit: "metre", img: "🧵", featured: true  },
  { id: 10, name: "Linen Fabric (per metre)",    category: "fabrics", price: 140,  moq: 50, stock: 800,  unit: "metre", img: "🧵", featured: false },
  { id: 11, name: "Polyester Blend (per metre)", category: "fabrics", price: 60,   moq: 100,stock: 5000, unit: "metre", img: "🧵", featured: false },
  { id: 12, name: "Men's Track Suit",            category: "sports",  price: 420,  moq: 12, stock: 120,  unit: "piece", img: "🩱", featured: false },
  { id: 13, name: "Sports Jersey (custom)",      category: "sports",  price: 190,  moq: 24, stock: 50,   unit: "piece", img: "👕", featured: false },
  { id: 14, name: "Festive Sherwani",            category: "ethnic",  price: 950,  moq: 6,  stock: 40,   unit: "piece", img: "🎽", featured: true  },
  { id: 15, name: "Lehenga Set",                 category: "ethnic",  price: 1100, moq: 6,  stock: 25,   unit: "piece", img: "👘", featured: false },
];

// Tier-based bulk discount rules (applied on catalog.html)
const DISCOUNT_TIERS = [
  { label: "1–49 pcs",   minQty: 1,   discount: 0   },
  { label: "50–99 pcs",  minQty: 50,  discount: 5   },
  { label: "100–199 pcs",minQty: 100, discount: 10  },
  { label: "200+ pcs",   minQty: 200, discount: 15  },
];

// Save to localStorage so admin.html changes persist in catalog.html
function saveProducts(data) {
  localStorage.setItem("sg_products", JSON.stringify(data));
}
function loadProducts() {
  const saved = localStorage.getItem("sg_products");
  return saved ? JSON.parse(saved) : PRODUCTS;
}
function resetProducts() {
  localStorage.removeItem("sg_products");
  return PRODUCTS;
}
