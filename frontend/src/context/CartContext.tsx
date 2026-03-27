// CartContext.tsx — Global cart state using React Context.
//
// The problem Context solves: the cart needs to be readable on the BooksPage
// (for CartSummary) AND on the CartPage, but these are siblings — neither is
// the parent of the other. Instead of "prop drilling" through App.tsx, we put
// the cart in a Context so any component can reach it directly.
//
// Three parts:
//   1. CartContextType — the interface (shape of what the context provides)
//   2. CartContext     — the context object itself
//   3. CartProvider    — the component that holds state and wraps the app
//   4. useCart         — a custom hook so components don't need to import both
//                        CartContext and useContext separately

import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import type { CartItem } from '../types/CartItem';

// The interface describes exactly what values and functions the context exposes.
// Like an interface in .NET — it declares what must exist without implementing it.
interface CartContextType {
  cart: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (bookId: number) => void;
  clearCart: () => void;
}

// createContext creates the context object. undefined as the default means
// "no value until a Provider supplies one." The custom hook below guards against this.
export const CartContext = createContext<CartContextType | undefined>(undefined);

// CartProvider holds the actual state and implements the cart functions.
// It wraps its children in CartContext.Provider so every child component
// (at any nesting depth) can call useCart() to access the cart.
export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cart, setCart] = useState<CartItem[]>([]);

  // addToCart handles two cases:
  //   1. Book already in cart → increase its quantity by 1 (using .map() to replace)
  //   2. New book → append it to the array (using spread operator)
  const addToCart = (item: CartItem) => {
    setCart((previousCart) => {
      // .find() returns the existing item, or undefined if this book isn't in the cart yet
      const existingItem = previousCart.find((c) => c.bookId === item.bookId);

      // .map() transforms every item — only the matching one gets its quantity incremented.
      // The spread { ...c } copies all fields; then quantity overrides just that field.
      const updatedCart = previousCart.map((c) =>
        c.bookId === item.bookId ? { ...c, quantity: c.quantity + 1 } : c
      );

      // Ternary: if book was already there, return the updated array; otherwise append it.
      return existingItem ? updatedCart : [...previousCart, item];
    });
  };

  // removeFromCart uses .filter() to keep everything EXCEPT the matching bookId.
  // "keep items where the ID does NOT match" = "remove the one that does match"
  const removeFromCart = (bookId: number) => {
    setCart((prev) => prev.filter((c) => c.bookId !== bookId));
  };

  const clearCart = () => setCart([]);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart }}>
      {children}
    </CartContext.Provider>
  );
};

// useCart is the custom hook that components call to access the cart.
// It combines useContext + CartContext into one import, and throws a helpful
// error if someone forgets to wrap their app in CartProvider.
export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
