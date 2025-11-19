import { useState } from "react";
import type { Product, CartItem } from "../types/Product";

export const useCart = () => {
  const [cart, setCart] = useState<CartItem[]>([]);

  const addToCart = (product: Product, quantity: number) => {
    setCart((prev: CartItem[]) => {
      const existing = prev.find((item) => item.product._id === product._id);

      // If product exists, increase qty
      if (existing) {
        return prev.map((item) =>
          item.product._id === product._id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }

      // Add new product
      return [...prev, { product, quantity }];
    });
  };

  const updateQuantity = (id: string, quantity: number) => {
  setCart((prev: CartItem[]) =>
    prev.map((item) =>
      item.product._id === id
        ? { ...item, quantity: Math.max(1, quantity) }
        : item
    )
  );
};

const removeFromCart = (id: string) => {
  setCart((prev: CartItem[]) =>
    prev.filter((item) => item.product._id !== id)
  );
};

  return { cart, addToCart, updateQuantity, removeFromCart };
};
