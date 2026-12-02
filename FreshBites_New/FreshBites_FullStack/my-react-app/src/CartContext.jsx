import { createContext, useContext, useState } from "react";

const CartContext = createContext(null);

export const useCart = () => {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }

  return context;
};
export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);


  // Add item to cart
  const addToCart = (item) => {
    // Check if item already exists
    const exists = cartItems.find((i) => i.id === item.id);
    if (exists) {
      setCartItems(
        cartItems.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        )
      );
    } else {
      setCartItems([...cartItems, { ...item, quantity: 1 }]);
    }
    
  };

  // Remove item from cart
  const removeFromCart = (id) => {
    setCartItems(cartItems.filter((item) => item.id !== id));
  };

  // Clear cart
  const clearCart = () => {
    setCartItems([]);
  };
  

  const value = { cartItems, addToCart, removeFromCart, clearCart };
  

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
