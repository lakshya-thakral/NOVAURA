import React from "react";
import { ShoppingBag, User, LogOut, ClipboardList } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

export default function Navbar({ onOpenCart, onOpenAuth, onOpenHistory, onViewShop }) {
  const { currentUser, logout } = useAuth();
  const { getCartCount } = useCart();

  return (
    <nav className="navbar">
      <div className="nav-logo" onClick={onViewShop}>
        <ShoppingBag className="logo-icon" size={26} color="#6366f1" />
        <span>AURA</span>
      </div>

      <div className="nav-actions">
        <button className="nav-btn" onClick={onViewShop}>
          Shop
        </button>

        {currentUser && (
          <button className="nav-btn" onClick={onOpenHistory}>
            <ClipboardList size={18} />
            <span>Orders</span>
          </button>
        )}

        {currentUser ? (
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <span className="user-name" style={{ fontSize: "0.9rem", color: "#9ca3af" }}>
              Hi, {currentUser.displayName || currentUser.email.split("@")[0]}
            </span>
            <button className="nav-btn" onClick={logout} title="Sign Out">
              <LogOut size={18} />
            </button>
          </div>
        ) : (
          <button className="nav-btn primary" onClick={onOpenAuth}>
            <User size={18} />
            <span>Sign In</span>
          </button>
        )}

        <div className="cart-badge-container">
          <button className="nav-btn" onClick={onOpenCart}>
            <ShoppingBag size={18} />
            <span>Cart</span>
          </button>
          {getCartCount() > 0 && (
            <span className="cart-badge">{getCartCount()}</span>
          )}
        </div>
      </div>
    </nav>
  );
}
