// src/contexts/CartContext.jsx
import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Load cart from localStorage on initial render
  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (item, quantity = 1, options = {}) => {
    setCart(prev => {
      const existingIndex = prev.findIndex(i => 
        i.id === item.id && 
        i.spiceLevel === (options.spiceLevel || 2) &&
        JSON.stringify(i.extras) === JSON.stringify(options.extras || []) &&
        i.specialInstructions === (options.specialInstructions || '')
      );
      
      if (existingIndex >= 0) {
        const updatedCart = [...prev];
        updatedCart[existingIndex].quantity += quantity;
        return updatedCart;
      }
      
      return [...prev, {
        ...item,
        key: Date.now(), // Add unique key for each item
        quantity,
        spiceLevel: options.spiceLevel || 2,
        extras: options.extras || [],
        specialInstructions: options.specialInstructions || ''
      }];
    });
  };

  const removeFromCart = (index) => {
    setCart(prev => prev.filter((_, i) => i !== index));
  };

  const updateQuantity = (index, newQuantity) => {
    if (newQuantity < 1) return;
    setCart(prev => {
      const updatedCart = [...prev];
      updatedCart[index].quantity = newQuantity;
      return updatedCart;
    });
  };

  const clearCart = () => {
    setCart([]);
  };

  const getTotalItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  const getItemTotalPrice = (item) => {
    const basePrice = typeof item.price === 'string' 
      ? parseFloat(item.price.replace(/[^0-9.]/g, '')) 
      : item.price;
      
    const extrasPrice = item.extras?.reduce((sum, extra) => sum + extra.price, 0) || 0;
    return (basePrice + extrasPrice) * item.quantity;
  };

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + getItemTotalPrice(item), 0);
  };

  return (
    <CartContext.Provider value={{
      cart,
      isCartOpen,
      setIsCartOpen,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      getTotalItems,
      getTotalPrice,
      getItemTotalPrice
    }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);