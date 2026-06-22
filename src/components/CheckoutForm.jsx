import React, { useState, useEffect } from "react";
import { ArrowLeft, CreditCard, ShoppingBag, ShieldCheck } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

export default function CheckoutForm({ onBack, onOrderSuccess }) {
  const { userProfile, currentUser } = useAuth();
  const { placeOrder, getTotal } = useCart();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: {
      street: "",
      city: "",
      postalCode: "",
      country: ""
    }
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);

  // Pre-fill form if user is logged in
  useEffect(() => {
    if (currentUser) {
      setFormData({
        name: userProfile?.name || currentUser.displayName || "",
        email: userProfile?.email || currentUser.email || "",
        phone: userProfile?.phone || "",
        address: {
          street: userProfile?.address?.street || "",
          city: userProfile?.address?.city || "",
          postalCode: userProfile?.address?.postalCode || "",
          country: userProfile?.address?.country || ""
        }
      });
    }
  }, [currentUser, userProfile]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name.startsWith("address.")) {
      const field = name.split(".")[1];
      setFormData(prev => ({
        ...prev,
        address: {
          ...prev.address,
          [field]: value
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    // Basic Validation
    if (!formData.name || !formData.email || !formData.phone || !formData.address.street || !formData.address.city || !formData.address.postalCode || !formData.address.country) {
      setError("Please fill out all billing and shipping fields.");
      return;
    }

    setIsSubmitting(true);
    try {
      const orderId = await placeOrder(formData);
      onOrderSuccess(orderId);
    } catch (err) {
      setError(err.message || "An error occurred while placing the order.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="checkout-container" style={{ animation: "fadeIn 0.3s ease" }}>
      <button className="nav-btn" onClick={onBack} style={{ marginBottom: "1.5rem", border: "none", padding: "0" }}>
        <ArrowLeft size={16} />
        <span style={{ marginLeft: "0.5rem" }}>Back to Cart</span>
      </button>

      <h4 style={{ color: "#fff", fontSize: "1.2rem", marginBottom: "1.5rem" }}>Shipping & Checkout</h4>

      {error && <div className="error-message">{error}</div>}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Full Name</label>
          <input
            id="name"
            type="text"
            name="name"
            className="form-input"
            value={formData.name}
            onChange={handleChange}
            required
            placeholder="John Doe"
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email Address</label>
          <input
            id="email"
            type="email"
            name="email"
            className="form-input"
            value={formData.email}
            onChange={handleChange}
            required
            placeholder="john@example.com"
            disabled={!!currentUser} // Lock email if logged in
          />
        </div>

        <div className="form-group">
          <label htmlFor="phone">Phone Number</label>
          <input
            id="phone"
            type="tel"
            name="phone"
            className="form-input"
            value={formData.phone}
            onChange={handleChange}
            required
            placeholder="+1 (555) 000-0000"
          />
        </div>

        <div className="form-group">
          <label htmlFor="street">Street Address</label>
          <input
            id="street"
            type="text"
            name="address.street"
            className="form-input"
            value={formData.address.street}
            onChange={handleChange}
            required
            placeholder="123 Main St, Apt 4B"
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="city">City</label>
            <input
              id="city"
              type="text"
              name="address.city"
              className="form-input"
              value={formData.address.city}
              onChange={handleChange}
              required
              placeholder="San Francisco"
            />
          </div>
          <div className="form-group">
            <label htmlFor="postalCode">Postal Code</label>
            <input
              id="postalCode"
              type="text"
              name="address.postalCode"
              className="form-input"
              value={formData.address.postalCode}
              onChange={handleChange}
              required
              placeholder="94103"
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="country">Country</label>
          <input
            id="country"
            type="text"
            name="address.country"
            className="form-input"
            value={formData.address.country}
            onChange={handleChange}
            required
            placeholder="United States"
          />
        </div>

        <div className="payment-notice" style={{
          background: "rgba(99, 102, 241, 0.05)",
          border: "1px solid var(--border-glow)",
          padding: "1rem",
          borderRadius: "var(--radius-sm)",
          marginBottom: "1.5rem",
          fontSize: "0.85rem",
          color: "var(--text-muted)",
          display: "flex",
          gap: "0.5rem",
          alignItems: "flex-start"
        }}>
          <ShieldCheck size={20} color="#10b981" style={{ flexShrink: 0 }} />
          <div>
            <strong style={{ color: "#fff", display: "block", marginBottom: "0.25rem" }}>Secure Order Verification</strong>
            We only support Cash on Delivery (COD) or Test Orders. Your credentials are securely written to the Firebase database.
          </div>
        </div>

        <button type="submit" className="checkout-btn" disabled={isSubmitting}>
          <CreditCard size={18} />
          <span>{isSubmitting ? "Processing..." : `Pay $${getTotal().toFixed(2)}`}</span>
        </button>
      </form>
    </div>
  );
}
