import React, { useState, useEffect } from "react";
import { X, Calendar, DollarSign, Package, Loader } from "lucide-react";
import { collection, query, where, orderBy, getDocs } from "firebase/firestore";
import { db } from "../firebase";
import { useAuth } from "../context/AuthContext";

export default function OrderHistory({ isOpen, onClose }) {
  const { currentUser } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!isOpen || !currentUser) return;

    async function fetchOrders() {
      setLoading(true);
      setError(null);
      try {
        const ordersRef = collection(db, "orders");
        // Query to get user's orders sorted by newest first
        const q = query(
          ordersRef,
          where("userId", "==", currentUser.uid),
          orderBy("createdAt", "desc")
        );

        const querySnapshot = await getDocs(q);
        const fetchedOrders = [];
        querySnapshot.forEach((doc) => {
          fetchedOrders.push({ id: doc.id, ...doc.data() });
        });
        setOrders(fetchedOrders);
      } catch (err) {
        console.error("Error fetching orders:", err);
        setError("Could not load your order history. Firestore indexes might be initializing.");
      } finally {
        setLoading(false);
      }
    }

    fetchOrders();
  }, [isOpen, currentUser]);

  if (!isOpen) return null;

  const formatDate = (isoString) => {
    try {
      const date = new Date(isoString);
      return date.toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      });
    } catch (e) {
      return isoString;
    }
  };

  return (
    <>
      <div className="sidebar-backdrop" onClick={onClose}></div>
      <div className="sidebar">
        <div className="sidebar-header">
          <h3>Your Orders</h3>
          <button className="close-btn" onClick={onClose}>
            <X size={24} />
          </button>
        </div>

        <div className="sidebar-content">
          {loading ? (
            <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "200px", flexDirection: "column", gap: "1rem", color: "var(--text-muted)" }}>
              <Loader size={32} className="animate-spin" style={{ animation: "spin 1s linear infinite", color: "var(--color-primary)" }} />
              <span>Loading orders...</span>
            </div>
          ) : error ? (
            <div className="error-message">{error}</div>
          ) : orders.length === 0 ? (
            <div className="cart-empty">
              <Package size={48} strokeWidth={1.5} />
              <p>You haven't placed any orders yet.</p>
            </div>
          ) : (
            <div className="order-history-list">
              {orders.map((order) => (
                <div className="order-history-item" key={order.id}>
                  <div className="order-history-meta">
                    <span className="order-history-date">
                      {formatDate(order.createdAt)}
                    </span>
                    <span className={`order-history-status ${order.status || "pending"}`}>
                      {order.status || "pending"}
                    </span>
                  </div>
                  
                  <div className="order-history-items-summary">
                    {order.items.map((item, index) => (
                      <div className="order-history-prod" key={index}>
                        <span className="order-history-prod-name">
                          {item.title}
                        </span>
                        <span className="order-history-prod-qty">
                          x{item.quantity} (${item.price})
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="order-history-total-row">
                    <span>Total Amount</span>
                    <span>${order.total.toFixed(2)}</span>
                  </div>
                  <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginTop: "0.75rem", fontFamily: "monospace", display: "flex", justifyContent: "space-between" }}>
                    <span>ID: {order.id.slice(0, 10)}...</span>
                    <span>COD Test Order</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
