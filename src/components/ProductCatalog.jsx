import React, { useState } from "react";
import { Plus } from "lucide-react";
import { useCart } from "../context/CartContext";

const PRODUCTS = [
  {
    id: "p1",
    title: "Aura SoundLink",
    description: "Immersive spatial audio with adaptive noise cancellation and 30-hour battery life.",
    price: 149,
    category: "Audio",
    badge: "Best Seller",
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "p2",
    title: "Beacon Hub",
    description: "Ambient smart lamp with gesture controls, circadian lighting, and wireless charging base.",
    price: 89,
    category: "Smart Home",
    badge: "New",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "p3",
    title: "Nova Watch",
    description: "Sleek titanium body, dynamic health tracking, dual-band GPS, and always-on OLED display.",
    price: 299,
    category: "Wearables",
    badge: "Premium",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "p4",
    title: "Helix Keypad",
    description: "Premium hot-swappable keyboard with solid aluminum body and quiet linear switches.",
    price: 179,
    category: "Desk Setup",
    badge: "Limited Edition",
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "p5",
    title: "Aero Charge",
    description: "Premium leather magnetic stand for charging your smartphone, watch, and earbuds simultaneously.",
    price: 69,
    category: "Smart Home",
    badge: "Essential",
    image: "https://images.unsplash.com/photo-1622445262465-2481c4574875?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "p6",
    title: "Zenith Lens",
    description: "Cinematic 1080p projection, autofocusing, built-in dual subwoofers, and smart OS.",
    price: 449,
    category: "Smart Home",
    badge: "Cinematic",
    image: "https://images.unsplash.com/photo-1535016120720-40c646be5580?w=600&auto=format&fit=crop&q=80"
  }
];

const CATEGORIES = ["All", "Audio", "Smart Home", "Wearables", "Desk Setup"];

export default function ProductCatalog() {
  const { addToCart } = useCart();
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProducts = selectedCategory === "All"
    ? PRODUCTS
    : PRODUCTS.filter(p => p.category === selectedCategory);

  return (
    <div>
      <header className="hero">
        <h2>Curated Living Devices</h2>
        <p>Premium minimalist tech and smart home gadgets designed to elevate your everyday routines.</p>
        
        <div className="categories-bar">
          {CATEGORIES.map(category => (
            <button
              key={category}
              className={`category-tab ${selectedCategory === category ? "active" : ""}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </header>

      <main className="products-grid">
        {filteredProducts.map(product => (
          <div className="product-card" key={product.id}>
            <div className="product-img-wrapper">
              <img
                src={product.image}
                alt={product.title}
                className="product-img"
                loading="lazy"
              />
              {product.badge && (
                <span className="product-badge">{product.badge}</span>
              )}
            </div>
            <div className="product-info">
              <h3 className="product-title">{product.title}</h3>
              <p className="product-desc">{product.description}</p>
              <div className="product-footer">
                <span className="product-price">${product.price}</span>
                <button
                  className="add-cart-btn"
                  onClick={() => addToCart(product)}
                >
                  <Plus size={18} />
                  <span>Add to Cart</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </main>
    </div>
  );
}
