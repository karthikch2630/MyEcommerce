import { create } from "zustand";
import axiosInstance from "../api/axiosInstance";

interface User {
  _id: string;
  name: string;
  email: string;
  avatar?: { url: string };
}

interface AuthState {
  user: User | null;
  loading: boolean;
  setUser: (u: User | null) => void;
  loadUser: () => Promise<void>;
  logout: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  loading: true,

  setUser: (u) => set({ user: u }),

  loadUser: async () => {
    try {
      const res = await axiosInstance.get("/auth/profile", {
        withCredentials: true,
      });
      set({ user: res.data.user, loading: false });
    } catch {
      set({ user: null, loading: false });
    }
  },

  logout: async () => {
    try {
      await axiosInstance.get("/auth/logout", {
        withCredentials: true,
      });
    } catch (err) {
      console.log("Logout error:", err);
    }

    // DO NOT DELETE COOKIE — backend already cleared it
    set({ user: null });
  },
}));
