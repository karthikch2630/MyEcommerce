import { create } from "zustand";
import type { Product } from "../types/Product";

interface WishlistState {
  wishlist: Product[];
  count: number;
  toggleWishlist: (product: Product) => void;
  isInWishlist: (id: string) => boolean;
  clearWishlist: () => void;
}

export const useWishlistStore = create<WishlistState>((set, get) => ({
  wishlist: JSON.parse(localStorage.getItem("wishlist") || "[]"),
  count: JSON.parse(localStorage.getItem("wishlist") || "[]").length,

  isInWishlist: (id) => get().wishlist.some((p) => p._id === id),

  toggleWishlist: (product) => {
    set((state) => {
      let updated;

      if (state.wishlist.some((p) => p._id === product._id)) {
        updated = state.wishlist.filter((p) => p._id !== product._id);
      } else {
        updated = [...state.wishlist, product];
      }

      localStorage.setItem("wishlist", JSON.stringify(updated));

      return { wishlist: updated, count: updated.length };
    });
  },

  clearWishlist: () => {
    localStorage.removeItem("wishlist");
    set({ wishlist: [], count: 0 });
  },
}));
