import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from "react-router-dom";
import { useEffect } from "react";

// Public Layout Components
import Header from "./components/Header";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";

// Public Pages
import Home from "./pages/Home";
import Envelopes from "./pages/Envelopes";
import Cards from "./pages/Cards";
import Stickers from "./pages/Stickers";
import Tags from "./pages/Tags";
import Decor from "./pages/Decor";
import GiftCorner from "./pages/GiftCorner";
import PaperPattern from "./pages/PaperPattern";
import Cardstocks from "./pages/Cardstocks";
import Posters from "./pages/Posters";
import CakeToppers from "./pages/CakeToppers";
import Wax from "./pages/Wax";
import Notebooks from "./pages/NoteBooks";
import ProductDetails from "./pages/ProductDetails";
import CartPage from "./pages/CartPage";
import CheckoutPage from "./pages/CheckOutPage";

// Auth Pages
import LoginPage from "./pages/auth/LoginPage";
import RegisterPage from "./pages/auth/RegisterPage";
import WishlistPage from "./pages/WishlistPage";
import ForgotPasswordPage from "./pages/auth/ForgotPasswordPage";
import ResetPasswordPage from "./pages/auth/ResetPasswordPage";

// Admin Layout
import AdminLayout from "./layout/AdminLayout";

// Admin Pages
import Dashboard from "./pages/admin/Dashboard";
import Products from "./pages/admin/Products";
import Orders from "./pages/admin/Orders";
import Users from "./pages/admin/Users";
import Analytics from "./pages/admin/Analytics";
import Settings from "./pages/admin/Settings";

import { useAuthStore } from "./store/useAuthStore";
import { useThemeStore } from "./store/useThemeStore";


// PUBLIC LAYOUT WRAPPER
function LayoutWrapper() {
  const location = useLocation();
  const pathname = location.pathname;

  const { loadUser } = useAuthStore();

  // Hide public header/footer on these routes
  const hideLayout =
    pathname === "/login" ||
    pathname === "/register" ||
    pathname === "/forgot-password" ||
    pathname.startsWith("/password/reset") ||
    pathname.startsWith("/admin");

  // Load user only for public pages
  useEffect(() => {
    if (!hideLayout) loadUser();
  }, [hideLayout, loadUser]);

  return (
    <>
      {!hideLayout && <Header />}

      <main className="min-h-screen">
        <Routes>
          {/* PUBLIC ROUTES */}
          <Route path="/" element={<Home />} />
          <Route path="/product/:id" element={<ProductDetails />} />

          {/* Categories */}
          <Route path="/category/envelopes" element={<Envelopes />} />
          <Route path="/category/cards" element={<Cards />} />
          <Route path="/category/stickers" element={<Stickers />} />
          <Route path="/category/tags" element={<Tags />} />
          <Route path="/category/decor" element={<Decor />} />
          <Route path="/category/gift-corner" element={<GiftCorner />} />
          <Route path="/category/paper-pattern" element={<PaperPattern />} />
          <Route path="/category/cardstocks" element={<Cardstocks />} />
          <Route path="/category/posters" element={<Posters />} />
          <Route path="/category/caketoppers" element={<CakeToppers />} />
          <Route path="/category/wax" element={<Wax />} />
          <Route path="/category/notebooks" element={<Notebooks />} />

          {/* Cart & Checkout */}
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />

          {/* Authentication */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/wishlist" element={<WishlistPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/password/reset/:token" element={<ResetPasswordPage />} />

          {/* ADMIN ROUTES */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="products" element={<Products />} />
            <Route path="orders" element={<Orders />} />
            <Route path="users" element={<Users />} />
            <Route path="analytics" element={<Analytics />} />
            <Route path="settings" element={<Settings />} />
          </Route>

          {/* Redirect /admin to dashboard */}
          <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
        </Routes>
      </main>

      {!hideLayout && <Footer />}
    </>
  );
}


// MAIN APP
function App() {
  const { setTheme } = useThemeStore();

  useEffect(() => {
    const savedTheme =
      (localStorage.getItem("theme") as "light" | "dark") || "light";
    setTheme(savedTheme);
  }, []);

  return (
    <Router>
      <ScrollToTop />
      <LayoutWrapper />
    </Router>
  );
}

export default App;
