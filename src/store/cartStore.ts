import { create } from "zustand";
import type { Product } from "../types/Product";

export interface CartItem {
  product: Product;
  quantity: number;
}

interface CartState {
  cart: CartItem[];
  addToCart: (product: Product, quantity: number) => void;
  updateQuantity: (id: string, quantity: number) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
}

export const useCartStore = create<CartState>((set) => ({
  cart: [],

  addToCart: (product, quantity) =>
    set((state) => {
      const exists = state.cart.find((i) => i.product._id === product._id);

      if (exists) {
        return {
          cart: state.cart.map((i) =>
            i.product._id === product._id
              ? { ...i, quantity: i.quantity + quantity }
              : i
          ),
        };
      }

      return {
        cart: [...state.cart, { product, quantity }],
      };
    }),

  updateQuantity: (id, quantity) =>
    set((state) => ({
      cart: state.cart.map((i) =>
        i.product._id === id ? { ...i, quantity: Math.max(1, quantity) } : i
      ),
    })),

  removeFromCart: (id) =>
    set((state) => ({
      cart: state.cart.filter((i) => i.product._id !== id),
    })),

  clearCart: () => set({ cart: [] }),
}));
