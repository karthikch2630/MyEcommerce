import React, { useState } from "react";
import type { ChangeEvent } from "react";
import { Instagram, Facebook, Twitter, Mail } from "lucide-react";

const Footer: React.FC = () => {
  const [email, setEmail] = useState<string>("");
  const [selectedType, setSelectedType] =
    useState<"homeowner" | "professional">("homeowner");

  const handleSubmit = (): void => {
    console.log("Submitted:", { email, type: selectedType });
    alert(`Thank you for subscribing! Email: ${email}`);
    setEmail("");
  };

  const handleEmailChange = (e: ChangeEvent<HTMLInputElement>): void => {
    setEmail(e.target.value);
  };

  const handleTypeChange = (e: ChangeEvent<HTMLInputElement>): void => {
    setSelectedType(e.target.value as "homeowner" | "professional");
  };

  return (
    <footer className="bg-gradient-to-br from-amber-100 via-rose-100 to-pink-100 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ================================================================
            MAIN FOOTER SECTIONS (VISIBLE ON MOBILE, TABLET & DESKTOP)
        ================================================================= */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 md:gap-10 mb-12">

          {/* CATALOG */}
          <div>
            <h3 className="text-gray-800 font-bold text-base md:text-lg mb-3 tracking-wide">
              CATALOG
            </h3>
            <ul className="space-y-2">
              {[
                "Envelopes",
                "Greeting Cards",
                "Stickers",
                "Notebooks",
                "Decorative Items",
              ].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-sm md:text-base text-gray-700 hover:text-red-500 transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* GET STARTED */}
          <div>
            <h3 className="text-gray-800 font-bold text-base md:text-lg mb-3 tracking-wide">
              GET STARTED
            </h3>
            <ul className="space-y-2">
              {[
                "Design Trade",
                "Gift Registry",
                "Corporate Gifting",
                "Wholesale",
              ].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-sm md:text-base text-gray-700 hover:text-red-500 transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* INFO */}
          <div>
            <h3 className="text-gray-800 font-bold text-base md:text-lg mb-3 tracking-wide">
              INFO
            </h3>
            <ul className="space-y-2">
              {[
                "Why Ribbonto Laces",
                "Our Story",
                "Our Quality",
                "Contact",
                "Careers",
                "FAQ",
              ].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-sm md:text-base text-gray-700 hover:text-red-500 transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* LEGAL */}
          <div>
            <h3 className="text-gray-800 font-bold text-base md:text-lg mb-3 tracking-wide">
              LEGAL
            </h3>
            <ul className="space-y-2">
              {["Privacy Policy", "Terms & Conditions", "Return Policy"].map(
                (item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-sm md:text-base text-gray-700 hover:text-red-500 transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* SOCIAL */}
          <div>
            <h3 className="text-gray-800 font-bold text-base md:text-lg mb-3 tracking-wide">
              SOCIAL
            </h3>
            <div className="flex gap-4">
              {[Instagram, Facebook, Twitter, Mail].map((Icon, idx) => (
                <a
                  key={idx}
                  href="#"
                  className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-gradient-to-r hover:from-red-500 hover:to-pink-500 hover:text-white transition-all duration-300 shadow-md"
                >
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* ================================================================
            LOGO + NEWSLETTER SECTION (CENTER)
        ================================================================= */}
        <div className="max-w-2xl mx-auto text-center mb-12">
          <div className="mb-6">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-red-600 to-pink-600 bg-clip-text text-transparent italic">
              Ribbon To Laces
            </h2>
          </div>

          <p className="text-gray-700 font-semibold text-xs md:text-sm tracking-widest mb-6">
            MAKE SPACE IN YOUR INBOX
          </p>

          {/* User Type Selection */}
          <div className="flex items-center justify-center gap-4 md:gap-6 mb-4 text-sm md:text-base">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="userType"
                value="homeowner"
                checked={selectedType === "homeowner"}
                onChange={handleTypeChange}
                className="w-4 h-4 text-red-500"
              />
              <span className="text-gray-700">Homeowner</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="userType"
                value="professional"
                checked={selectedType === "professional"}
                onChange={handleTypeChange}
                className="w-4 h-4 text-red-500"
              />
              <span className="text-gray-700">Trade Professional</span>
            </label>
          </div>

          {/* Email Submit */}
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              value={email}
              onChange={handleEmailChange}
              placeholder="Enter your email address"
              className="flex-1 px-4 py-3 bg-white/50 border-b-2 border-gray-400 focus:border-red-500 outline-none text-gray-700 placeholder-gray-500 text-sm md:text-base"
              required
            />
            <button
              onClick={handleSubmit}
              className="px-6 py-3 bg-gradient-to-r from-red-600 to-pink-600 text-white font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300 whitespace-nowrap text-sm md:text-base"
            >
              SUBMIT
            </button>
          </div>
        </div>

        {/* ================================================================
            BOTTOM COPYRIGHT ROW
        ================================================================= */}
        <div className="border-t border-gray-400 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs md:text-sm text-gray-600">
          <p>© COPYRIGHT RIBBON TO LACES 2024</p>
          <p>
            DESIGNED BY <span className="font-semibold">TACT ADVERTISING</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
