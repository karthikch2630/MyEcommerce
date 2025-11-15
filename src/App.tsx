import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useState } from "react";
import Home from "./pages/Home";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import Envelopes from "./pages/Envelopes"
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
import ProductDetails from "./components/ProductDetails";

function App() {
  const [user, setUser] = useState<{ name: string; email: string; id: string } | null>(null);
  return (
    <Router>
      <ScrollToTop />
      {/* Header visible on all pages */}
      <Header user={user} setUser={setUser} />

      <main className="min-h-screen">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/category/envelopes" element={<Envelopes/>} />
          <Route path="/category/cards" element={<Cards/>} />
          <Route path="/category/stickers" element={<Stickers/>} />
          <Route path="/category/tags" element={<Tags/>} />
          <Route path="/category/decor" element={<Decor />} />
          <Route path="/category/gift-corner" element={<GiftCorner />} />
          <Route path="/category/paper-pattern" element={<PaperPattern />} />
          <Route path="/category/cardstocks" element={<Cardstocks />} />
          <Route path="/category/posters" element={<Posters />} />
          <Route path="/category/caketoppers" element={<CakeToppers />} />
          <Route path="/category/wax" element={<Wax />} />
          <Route path="/category/notebooks" element={<Notebooks />} />
        </Routes>
      </main>

      {/* Footer visible on all pages */}
      <Footer />
    </Router>
  );
}

export default App;
