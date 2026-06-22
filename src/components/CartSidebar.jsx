import React, { useState } from "react";
import { X, Trash2, ShoppingCart, Plus, Minus, Sparkles } from "lucide-react";
import { useCart } from "../context/CartContext";
import CheckoutForm from "./CheckoutForm";

export default function CartSidebar({ isOpen, onClose }) {
  const { 
    cart, 
    updateQuantity, 
    removeFromCart, 
    getSubtotal, 
    getTax, 
    getTotal 
  } = useCart();

  const [view, setView] = useState("cart"); // "cart" | "checkout" | "success"
  const [successOrderId, setSuccessOrderId] = useState("");

  if (!isOpen) return null;

  const handleOrderSuccess = (orderId) => {
    setSuccessOrderId(orderId);
    setView("success");
  };

  const handleClose = () => {
    setView("cart");
    onClose();
  };

  return (
    <>
      <div className="sidebar-backdrop" onClick={handleClose}></div>
      <div className="sidebar">
        <div className="sidebar-header">
          <h3>
            {view === "cart" && "Your Cart"}
            {view === "checkout" && "Checkout"}
            {view === "success" && "Order Placed!"}
          </h3>
          <button className="close-btn" onClick={handleClose}>
            <X size={24} />
          </button>
        </div>

        <div className="sidebar-content">
          {view === "cart" && (
            <>
              {cart.length === 0 ? (
                <div className="cart-empty">
                  <ShoppingCart size={48} strokeWidth={1.5} />
                  <p>Your cart is empty.</p>
                  <button className="nav-btn primary" onClick={handleClose}>
                    Start Shopping
                  </button>
                </div>
              ) : (
                <div className="cart-list">
                  {cart.map((item) => (
                    <div className="cart-item" key={item.product.id}>
                      <img
                        src={item.product.image}
                        alt={item.product.title}
                        className="cart-item-img"
                      />
                      <div className="cart-item-info">
                        <h4 className="cart-item-title">{item.product.title}</h4>
                        <span className="cart-item-price">
                          ${item.product.price}
                        </span>
                      </div>
                      <div className="cart-item-actions">
                        <button
                          className="qty-btn"
                          onClick={() =>
                            updateQuantity(item.product.id, item.quantity - 1)
                          }
                        >
                          <Minus size={12} />
                        </button>
                        <span className="qty-val">{item.quantity}</span>
                        <button
                          className="qty-btn"
                          onClick={() =>
                            updateQuantity(item.product.id, item.quantity + 1)
                          }
                        >
                          <Plus size={12} />
                        </button>
                        <button
                          className="delete-item-btn"
                          onClick={() => removeFromCart(item.product.id)}
                          title="Remove item"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}

          {view === "checkout" && (
            <CheckoutForm
              onBack={() => setView("cart")}
              onOrderSuccess={handleOrderSuccess}
            />
          )}

          {view === "success" && (
            <div className="success-panel">
              <div className="success-icon-wrapper">
                <Sparkles size={32} />
              </div>
              <h4>Thank you for your order!</h4>
              <p>Your details have been successfully written to the Firebase database.</p>
              <div className="order-id-badge">
                Order ID: {successOrderId}
              </div>
              <button
                className="nav-btn primary"
                onClick={handleClose}
                style={{ width: "100%" }}
              >
                Continue Shopping
              </button>
            </div>
          )}
        </div>

        {view === "cart" && cart.length > 0 && (
          <div className="sidebar-footer">
            <div className="summary-row">
              <span>Subtotal</span>
              <span>${getSubtotal().toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Est. Tax (8%)</span>
              <span>${getTax().toFixed(2)}</span>
            </div>
            <div className="summary-row total">
              <span>Total</span>
              <span>${getTotal().toFixed(2)}</span>
            </div>
            <button 
              className="checkout-btn" 
              onClick={() => setView("checkout")}
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </>
  );
}
