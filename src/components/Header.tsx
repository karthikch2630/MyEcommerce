import React, { useState, useCallback, useMemo, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  Heart,
  ShoppingCart,
  Menu,
  X,
  ChevronDown,
} from "lucide-react";

interface HeaderProps {
  user: { name: string; email: string; id: string } | null;
  setUser: (user: { name: string; email: string; id: string } | null) => void;
}

interface Category {
  name: string;
  sub: string[];
}

const Header: React.FC<HeaderProps> = ({ user, setUser }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<number | null>(null);
  const [searchFocused, setSearchFocused] = useState(false);

  const [avatarOpen, setAvatarOpen] = useState(false);
  const avatarRef = useRef<HTMLDivElement>(null);

  const toSlug = (name: string) =>
  name.toLowerCase().replace(/\s+/g, "-");


  // Close avatar dropdown when clicking outside
  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (
        avatarRef.current &&
        !avatarRef.current.contains(e.target as Node)
      ) {
        setAvatarOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  const categories: Category[] = useMemo(
    () => [
      { name: "Envelopes", sub: ["Luxury", "Premium", "Kids"] },
      { name: "Cards", sub: ["Various Types"] },
      { name: "Stickers", sub: ["Various Types"] },
      { name: "Tags", sub: ["Various Types"] },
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

  const toggleDropdown = useCallback(
    (index: number) => {
      setActiveDropdown(activeDropdown === index ? null : index);
    },
    [activeDropdown]
  );

  const closeMobileMenu = () => setMobileMenuOpen(false);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setUser(null);
    setAvatarOpen(false);
    closeMobileMenu();
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      {/* TOP HEADER */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* LOGO */}
          <Link to="/">
            <div className="text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-red-600 to-pink-600 bg-clip-text text-transparent italic">
              Ribbon To Laces
            </div>
          </Link>

          {/* DESKTOP SEARCH */}
          <div className="hidden lg:flex flex-1 max-w-md mx-8">
            <div
              className={`relative w-full transition-all duration-300 ${
                searchFocused ? "shadow-lg" : ""
              }`}
            >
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
              <button className="text-sm font-medium text-gray-700 hover:text-red-600 transition-all">
                Login / Register
              </button>
            ) : (
              <div className="relative" ref={avatarRef}>
                {/* AVATAR BUTTON */}
                <button
                  onClick={() => setAvatarOpen(!avatarOpen)}
                  className="w-10 h-10 rounded-full bg-gradient-to-r from-red-600 to-pink-600 text-white flex items-center justify-center font-semibold shadow-md hover:shadow-lg transition-all duration-300"
                >
                  {user.name.charAt(0).toUpperCase()}
                </button>

                {/* AVATAR DROPDOWN */}
                {avatarOpen && (
                  <div className="absolute right-0 mt-3 w-56 bg-white/100 border border-gray-100 rounded-xl shadow-xl py-2 animate-fadeIn z-50">
                    <div className="px-4 py-2 border-b border-gray-100">
                      <p className="text-sm font-semibold text-gray-900">
                        {user.name}
                      </p>
                      <p className="text-xs text-gray-500">{user.email}</p>
                    </div>

                    <Link
                      to="/profile"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-red-50 hover:text-red-600"
                    >
                      My Profile
                    </Link>

                    <Link
                      to="/orders"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-red-50 hover:text-red-600"
                    >
                      My Orders
                    </Link>

                    <Link
                      to="/wishlist"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-red-50 hover:text-red-600"
                    >
                      Wishlist
                    </Link>

                    <button
                      onClick={handleLogout}
                      className="block w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-red-50 hover:text-red-600"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* WISHLIST */}
            <button className="relative text-gray-700 hover:text-red-600 transition-all">
              <Heart className="w-6 h-6" />
              <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                0
              </span>
            </button>

            {/* CART */}
            <button className="relative text-gray-700 hover:text-red-600 transition-all">
              <ShoppingCart className="w-6 h-6" />
              <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                0
              </span>
            </button>
          </div>

          {/* MOBILE HEADER ACTIONS */}
          <div className="flex lg:hidden items-center space-x-4">
            {/* MOBILE AVATAR ON TOP */}
            {user && (
              <div className="relative" ref={avatarRef}>
                <button
                  onClick={() => setAvatarOpen(!avatarOpen)}
                  className="w-9 h-9 rounded-full bg-gradient-to-r from-red-600 to-pink-600 text-white flex items-center justify-center font-semibold shadow-md"
                >
                  {user.name.charAt(0).toUpperCase()}
                </button>

                {/* MOBILE AVATAR DROPDOWN */}
                {avatarOpen && (
                  <div className="absolute right-0 mt-3 w-48 bg-white/100 border border-gray-100 rounded-xl shadow-xl py-2 animate-fadeIn z-50">
                    <p className="px-4 py-1 text-sm font-semibold text-gray-800">
                      {user.name}
                    </p>

                    <Link
                      to="/profile"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-red-50 hover:text-red-600"
                    >
                      My Profile
                    </Link>

                    <Link
                      to="/orders"
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-red-50 hover:text-red-600"
                    >
                      My Orders
                    </Link>

                    <button
                      onClick={handleLogout}
                      className="block w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-red-50 hover:text-red-600"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* MOBILE WISHLIST */}
            <Heart className="w-5 h-5 text-gray-700" />

            {/* MOBILE CART */}
            <ShoppingCart className="w-5 h-5 text-gray-700" />

            {/* MENU BUTTON */}
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? (
                <X className="w-6 h-6 text-gray-700" />
              ) : (
                <Menu className="w-6 h-6 text-gray-700" />
              )}
            </button>
          </div>
        </div>

        {/* MOBILE SEARCH */}
        <div className="lg:hidden pb-4">
          <div className="relative">
            <input
              type="search"
              placeholder="Search products..."
              className="w-full pl-10 pr-4 py-2.5 rounded-full border-2 border-gray-200 focus:border-red-500 outline-none"
            />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          </div>
        </div>
      </div>

      {/* DESKTOP NAVIGATION */}
      <nav className="hidden lg:block border-t border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center space-x-1">
            {categories.map((category, index) => (
              <div
                key={category.name}
                className="relative group"
                onMouseEnter={() => toggleDropdown(index)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link
                 to={`/category/${toSlug(category.name)}`}
                  className="flex items-center space-x-1 px-4 py-4 text-sm font-medium text-gray-700 hover:text-red-600 transition-all"
                >
                  {category.name}
                  {category.sub.length > 0 && (
                    <ChevronDown className="w-4 h-4 transition-transform group-hover:rotate-180" />
                  )}
                </Link>

                {activeDropdown === index && category.sub.length > 0 && (
                  <div className="absolute left-0 mt-1 w-48 bg-white/100 border border-gray-100 shadow-xl rounded-xl py-2 animate-fadeIn">
                    {category.sub.map((sub) => (
                      <Link
                        key={sub}
                        to={`/category/${category.name}/${sub}`}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-red-50 hover:text-red-600"
                      >
                        {sub}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </nav>

      {/* MOBILE SIDE MENU */}
      {mobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-50"
          onClick={closeMobileMenu}
        >
          <div
            className="absolute right-0 top-0 h-full w-80 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6">
              {/* SIDE MENU USER INFO */}
              {!user ? (
                <button className="w-full mb-6 py-3 text-white bg-gradient-to-r from-red-600 to-pink-600 rounded-lg font-semibold">
                  Login / Register
                </button>
              ) : (
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-red-100 text-red-600 rounded-full flex items-center justify-center font-bold text-lg">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{user.name}</p>
                    <p className="text-sm text-gray-500">{user.email}</p>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="ml-auto text-red-600 font-medium text-sm"
                  >
                    Logout
                  </button>
                </div>
              )}

              {/* MOBILE CATEGORIES */}
              {categories.map((category, index) => (
                <div key={category.name}>
                  <button
                    onClick={() => toggleDropdown(index)}
                    className="w-full flex items-center justify-between py-3 px-4 font-medium text-gray-900 hover:bg-gray-50 rounded-lg"
                  >
                    {category.name}
                    {category.sub.length > 0 && (
                      <ChevronDown
                        className={`w-5 h-5 transition-all ${
                          activeDropdown === index ? "rotate-180" : ""
                        }`}
                      />
                    )}
                  </button>

                  {activeDropdown === index && category.sub.length > 0 && (
                    <div className="ml-4 mt-1 space-y-1">
                      {category.sub.map((sub) => (
                        <Link
                          key={sub}
                          to={`/category/${category.name}/${sub}`}
                          onClick={closeMobileMenu}
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-red-50 hover:text-red-600 rounded-lg"
                        >
                          {sub}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
