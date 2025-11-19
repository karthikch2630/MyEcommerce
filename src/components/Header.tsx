import React, { useState, useMemo, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Search, Heart, ShoppingCart, Menu, X } from "lucide-react";
import { useWishlistStore } from "../store/wishlistStore";
import { useCartStore } from "../store/cartStore";
import { useAuthStore } from "../store/useAuthStore";

interface Category {
  name: string;
  sub: string[];
}

const Header: React.FC = () => {
  const navigate = useNavigate();

  const cart = useCartStore((state) => state.cart);
  const wishlistCount = useWishlistStore((state) => state.count);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const { user, logout } = useAuthStore();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const [desktopAvatarOpen, setDesktopAvatarOpen] = useState(false);
  const [mobileAvatarOpen, setMobileAvatarOpen] = useState(false);

  const desktopAvatarRef = useRef<HTMLDivElement>(null);
  const mobileAvatarRef = useRef<HTMLDivElement>(null);

  const toSlug = (name: string) => name.toLowerCase().replace(/\s+/g, "-");

  const handleLogout = () => {
    logout();
    setDesktopAvatarOpen(false);
    setMobileAvatarOpen(false);
    setMobileMenuOpen(false);
    navigate("/");
  };

  const closeMobileMenu = () => setMobileMenuOpen(false);

  // Click outside to close avatar dropdowns
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (desktopAvatarRef.current && !desktopAvatarRef.current.contains(e.target as Node)) {
        setDesktopAvatarOpen(false);
      }
      if (mobileAvatarRef.current && !mobileAvatarRef.current.contains(e.target as Node)) {
        setMobileAvatarOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Sticky header with beautiful scroll effect
  useEffect(() => {
    const header = document.querySelector("header");
    const handleScroll = () => {
      if (window.scrollY > 20) {
        header?.classList.add("shadow-xl", "bg-white/95", "backdrop-blur-md");
      } else {
        header?.classList.remove("shadow-xl", "bg-white/95", "backdrop-blur-md");
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const categories: Category[] = useMemo(
    () => [
      { name: "Envelopes", sub: [] },
      { name: "Cards", sub: [] },
      { name: "Stickers", sub: [] },
      { name: "Tags", sub: [] },
      { name: "Decor", sub: [] },
      { name: "Gift Corner", sub: [] },
      { name: "Paper Pattern", sub: [] },
      { name: "Cardstocks", sub: [] },
      { name: "Posters", sub: [] },
      { name: "Caketoppers", sub: [] },
      { name: "Wax", sub: [] },
      { name: "Notebooks", sub: [] },
    ],
    []
  );

  return (
    <>
      {/* FULLY STICKY + BEAUTIFUL HEADER */}
      <header className="fixed inset-x-0 top-0 bg-white shadow-md z-[9999] transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* LOGO */}
            <Link to="/" onClick={closeMobileMenu}>
              <div className="text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-red-600 to-pink-600 bg-clip-text text-transparent italic">
                Ribbon To Laces
              </div>
            </Link>

            {/* DESKTOP SEARCH */}
            <div className="hidden lg:flex flex-1 max-w-md mx-8">
              <div className={`relative w-full transition-all duration-300 ${searchFocused ? "shadow-lg" : ""}`}>
                <input
                  type="search"
                  placeholder="Search products..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-full border border-gray-300 focus:border-red-500 focus:ring-1 focus:ring-red-500 outline-none"
                  onFocus={() => setSearchFocused(true)}
                  onBlur={() => setSearchFocused(false)}
                />
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              </div>
            </div>

            {/* DESKTOP ACTIONS */}
            <div className="hidden lg:flex items-center space-x-6">
              {!user ? (
                <Link to="/login">
                  <button className="text-sm font-medium text-gray-700 hover:text-red-600 transition-all">
                    Login / Register
                  </button>
                </Link>
              ) : (
                <div ref={desktopAvatarRef} className="relative">
                  <button
                    onClick={() => setDesktopAvatarOpen(!desktopAvatarOpen)}
                    className="w-10 h-10 rounded-full bg-gradient-to-r from-red-600 to-pink-600 text-white flex items-center justify-center font-semibold shadow-md hover:shadow-lg transition-all"
                  >
                    {user.name.charAt(0).toUpperCase()}
                  </button>

                  {desktopAvatarOpen && (
                    <div className="absolute right-0 mt-3 w-56 bg-white border border-gray-100 rounded-xl shadow-xl py-2 z-[2000]">
                      <div className="px-4 py-2 border-b border-gray-100">
                        <p className="text-sm font-semibold text-gray-900">{user.name}</p>
                        <p className="text-xs text-gray-500">{user.email}</p>
                      </div>
                      <Link to="/profile" onClick={() => setDesktopAvatarOpen(false)} className="block px-4 py-2 text-sm text-gray-700 hover:bg-red-50 hover:text-red-600">
                        My Profile
                      </Link>
                      <Link to="/orders" onClick={() => setDesktopAvatarOpen(false)} className="block px-4 py-2 text-sm text-gray-700 hover:bg-red-50 hover:text-red-600">
                        My Orders
                      </Link>
                      <Link to="/wishlist" onClick={() => setDesktopAvatarOpen(false)} className="block px-4 py-2 text-sm text-gray-700 hover:bg-red-50 hover:text-red-600">
                        Wishlist
                      </Link>
                      <button onClick={handleLogout} className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-red-50 hover:text-red-600">
                        Logout
                      </button>
                    </div>
                  )}
                </div>
              )}

              <Link to="/wishlist">
                <div className="relative">
                  <Heart className={`w-6 h-6 ${wishlistCount > 0 ? "fill-red-600 text-red-600" : "text-gray-700"}`} />
                  {wishlistCount > 0 && (
                    <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-medium">
                      {wishlistCount}
                    </span>
                  )}
                </div>
              </Link>

              <Link to="/cart">
                <div className="relative">
                  <ShoppingCart className="w-6 h-6 text-gray-700" />
                  {cartCount > 0 && (
                    <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-medium">
                      {cartCount}
                    </span>
                  )}
                </div>
              </Link>
            </div>

            {/* MOBILE ACTIONS */}
            <div className="flex lg:hidden items-center space-x-4">
              {user && (
                <div ref={mobileAvatarRef} className="relative">
                  <button
                    onClick={() => setMobileAvatarOpen(!mobileAvatarOpen)}
                    className="w-9 h-9 rounded-full bg-gradient-to-r from-red-600 to-pink-600 text-white flex items-center justify-center font-semibold shadow-md"
                  >
                    {user.name.charAt(0).toUpperCase()}
                  </button>

                  {mobileAvatarOpen && (
                    <div className="absolute right-0 mt-3 w-48 bg-white border border-gray-100 rounded-xl shadow-xl py-2 z-[2000]">
                      <p className="px-4 py-2 text-sm font-semibold">{user.name}</p>
                      <Link
                        to="/profile"
                        onClick={() => { setMobileAvatarOpen(false); closeMobileMenu(); }}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-red-50 hover:text-red-600"
                      >
                        My Profile
                      </Link>
                      <Link
                        to="/orders"
                        onClick={() => { setMobileAvatarOpen(false); closeMobileMenu(); }}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-red-50 hover:text-red-600"
                      >
                        My Orders
                      </Link>
                      <button onClick={handleLogout} className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-red-50 hover:text-red-600">
                        Logout
                      </button>
                    </div>
                  )}
                </div>
              )}

              <Link to="/wishlist" onClick={closeMobileMenu}>
                <Heart className={`w-6 h-6 ${wishlistCount > 0 ? "fill-red-600 text-red-600" : "text-gray-700"}`} />
              </Link>

              <Link to="/cart" onClick={closeMobileMenu}>
                <div className="relative">
                  <ShoppingCart className="w-6 h-6 text-gray-700" />
                  {cartCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                      {cartCount}
                    </span>
                  )}
                </div>
              </Link>

              <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Search */}
          <div className="lg:hidden pb-4 px-4">
            <div className="relative">
              <input
                type="search"
                placeholder="Search products..."
                className="w-full pl-10 pr-4 py-2.5 rounded-full border-2 border-gray-200 focus:border-red-500 outline-none transition"
              />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            </div>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:block border-t border-gray-100 bg-white">
          <div className="max-w-7xl mx-auto px-4 py-3 flex justify-center flex-wrap gap-2">
            {categories.map((cat) => (
              <Link
                key={cat.name}
                to={`/category/${toSlug(cat.name)}`}
                className="px-5 py-2 text-sm font-medium text-gray-700 hover:text-red-600 transition-all hover:bg-red-50 rounded-lg"
              >
                {cat.name}
              </Link>
            ))}
          </div>
        </nav>
      </header>

            {/* MOBILE SIDEBAR - APPEARS ON TOP OF HEADER (HIGHEST Z-INDEX) */}
      {mobileMenuOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-black/60 backdrop-blur-md z-[99999]" 
          onClick={closeMobileMenu}
        >
          <div
            className="absolute right-0 top-0 h-full w-80 bg-white shadow-2xl z-[99999] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Fixed Top Section */}
            <div className="px-6 pt-8 pb-6 border-b border-gray-100 bg-white">
              {!user ? (
                <Link to="/login" onClick={closeMobileMenu}>
                  <button className="w-full py-3.5 px-6 bg-gradient-to-r from-red-600 to-pink-600 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200">
                    Login / Register
                  </button>
                </Link>
              ) : (
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-red-500 to-pink-600 p-0.5 shadow-lg">
                    <div className="w-full h-full rounded-full bg-white flex items-center justify-center">
                      <span className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-br from-red-600 to-pink-600">
                        {user.name.charAt(0).toUpperCase()}
                      </span>
                    </div>
                  </div>
                  <div className="flex-1">
                    <p className="font-bold text-gray-900 text-lg">{user.name}</p>
                    <p className="text-sm text-gray-500 truncate">{user.email}</p>
                  </div>
                </div>
              )}
            </div>

            {/* Scrollable Menu */}
            <div className="flex-1 overflow-y-auto px-4 py-4">
              <div className="space-y-1">
                {categories.map((category) => (
                  <Link
                    key={category.name}
                    to={`/category/${toSlug(category.name)}`}
                    onClick={closeMobileMenu}
                    className="block py-3.5 px-5 text-base font-medium text-gray-700 hover:bg-red-50 hover:text-red-600 rounded-xl transition-all duration-200 hover:translate-x-1"
                  >
                    {category.name}
                  </Link>
                ))}
              </div>

              <div className="mt-8 pt-6 border-t border-gray-100 space-y-2">
                <Link to="/wishlist" onClick={closeMobileMenu} className="flex items-center gap-4 py-3.5 px-5 text-gray-700 hover:bg-red-50 hover:text-red-600 rounded-xl transition-all">
                  <Heart className={`w-5 h-5 ${wishlistCount > 0 ? "fill-red-600 text-red-600" : ""}`} />
                  <span className="font-medium">Wishlist {wishlistCount > 0 && `(${wishlistCount})`}</span>
                </Link>
                <Link to="/cart" onClick={closeMobileMenu} className="flex items-center gap-4 py-3.5 px-5 text-gray-700 hover:bg-red-50 hover:text-red-600 rounded-xl transition-all">
                  <ShoppingCart className="w-5 h-5" />
                  <span className="font-medium">My Cart {cartCount > 0 && `(${cartCount})`}</span>
                </Link>
                {user && (
                  <>
                    <Link to="/profile" onClick={closeMobileMenu} className="flex items-center gap-4 py-3.5 px-5 text-gray-700 hover:bg-red-50 hover:text-red-600 rounded-xl transition-all">
                      <div className="w-5 h-5 rounded-full bg-gradient-to-r from-red-600 to-pink-600" />
                      <span className="font-medium">My Profile</span>
                    </Link>
                    <Link to="/orders" onClick={closeMobileMenu} className="flex items-center gap-4 py-3.5 px-5 text-gray-700 hover:bg-red-50 hover:text-red-600 rounded-xl transition-all">
                      <div className="w-5 h-5 rounded-full bg-gray-400" />
                      <span className="font-medium">My Orders</span>
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-4 py-3.5 px-5 text-red-600 hover:bg-red-50 rounded-xl transition-all text-left font-medium"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                      </svg>
                      Logout
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;