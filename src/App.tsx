import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";

import Home from "./pages/Home";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";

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

import LoginPage from "./pages/auth/LoginPage";
import RegisterPage from "./pages/auth/RegisterPage";
import WishlistPage from "./pages/WishlistPage";
import ForgotPasswordPage from "./pages/auth/ForgotPasswordPage";
import ResetPasswordPage from "./pages/auth/ResetPasswordPage";

import { useAuthStore } from "./store/useAuthStore";

function LayoutWrapper() {
  const location = useLocation();

  // Pages where header/footer should NOT show
  const hideLayout =
    location.pathname === "/login" || location.pathname === "/register" || location.pathname === "/forgot-password" || location.pathname === "/password/reset/:token";

  const { loadUser } = useAuthStore();

  // Load user ONLY when not on login/register
  useEffect(() => {
    if (!hideLayout) {
      loadUser();
    }
  }, [hideLayout]);

  return (
    <>
      {!hideLayout && <Header />}

      <main className="min-h-screen">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/product/:id" element={<ProductDetails />} />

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

          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />

          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/wishlist" element={<WishlistPage />} />
          <Route path="/password/reset/:token" element={<ResetPasswordPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />

        </Routes>
      </main>

      {!hideLayout && <Footer />}
    </>
  );
}


function App() {
  return (
    <Router>
      <ScrollToTop />
      <LayoutWrapper />
    </Router>
  );
}

export default App;
