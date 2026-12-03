"use client";

import { useState } from "react";

export default function Home() {
  const [search, setSearch] = useState("");

  const categories = [
    "Grocery",
    "Fashion",
    "Electronics",
    "Mobiles",
    "Beauty",
    "Home & Kitchen",
    "Medicines",
    "Sports",
  ];

  return (
    <main>
      <header>
        <h1>🛍️ ShopEase</h1>
        <p>Everything you need, delivered with ease.</p>

        <input
          type="text"
          placeholder="Search products and shops..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <button>Login / Signup</button>
        <button>🛒 Cart</button>
      </header>

      <section>
        <h2>Welcome to ShopEase</h2>
        <h3>One App. Everything You Need.</h3>
        <p>
          Shop from local stores in Lucknow and Ayodhya.
        </p>
      </section>

      <section>
        <h2>Shop by Category</h2>

        <div>
          {categories.map((category) => (
            <button key={category}>
              {category}
            </button>
          ))}
        </div>
      </section>

      <section>
        <h2>Our Products</h2>
        <p>
          Products from registered sellers will appear here.
        </p>
      </section>

      <footer>
        <p>© 2026 ShopEase. All Rights Reserved.</p>
      </footer>
    </main>
  );
}
