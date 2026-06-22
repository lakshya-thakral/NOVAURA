import React, { createContext, useContext, useState, useEffect } from "react";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../firebase";
import { useAuth } from "./AuthContext";

const CartContext = createContext();

export function useCart() {
  return useContext(CartContext);
}

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });
  
  const { currentUser, updateProfileDetails } = useAuth();

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // Add to cart
  const addToCart = (product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.product.id === product.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevCart, { product, quantity: 1 }];
    });
  };

  // Remove from cart
  const removeFromCart = (productId) => {
    setCart((prevCart) => prevCart.filter((item) => item.product.id !== productId));
  };

  // Update item quantity
  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  // Clear cart
  const clearCart = () => {
    setCart([]);
  };

  // Calculations
  const getSubtotal = () => {
    return cart.reduce((total, item) => total + item.product.price * item.quantity, 0);
  };

  const getTax = () => {
    return getSubtotal() * 0.08; // 8% tax rate
  };

  const getTotal = () => {
    return getSubtotal() + getTax();
  };

  const getCartCount = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  // Place order to Firestore
  const placeOrder = async (customerDetails) => {
    if (cart.length === 0) throw new Error("Cart is empty");

    const orderData = {
      userId: currentUser ? currentUser.uid : "anonymous",
      customerDetails: {
        name: customerDetails.name,
        email: customerDetails.email,
        phone: customerDetails.phone,
        address: {
          street: customerDetails.address.street,
          city: customerDetails.address.city,
          postalCode: customerDetails.address.postalCode,
          country: customerDetails.address.country,
        }
      },
      items: cart.map((item) => ({
        id: item.product.id,
        title: item.product.title,
        price: item.product.price,
        quantity: item.quantity,
        image: item.product.image
      })),
      subtotal: getSubtotal(),
      tax: getTax(),
      total: getTotal(),
      status: "pending",
      createdAt: new Date().toISOString()
    };

    // Save order to orders collection
    const docRef = await addDoc(collection(db, "orders"), orderData);

    // Save/update user profile default details if logged in
    if (currentUser) {
      await updateProfileDetails({
        name: customerDetails.name,
        phone: customerDetails.phone,
        address: {
          street: customerDetails.address.street,
          city: customerDetails.address.city,
          postalCode: customerDetails.address.postalCode,
          country: customerDetails.address.country,
        }
      });
    }

    // Clear cart on success
    clearCart();
    return docRef.id;
  };

  const value = {
    cart,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getSubtotal,
    getTax,
    getTotal,
    getCartCount,
    placeOrder
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
