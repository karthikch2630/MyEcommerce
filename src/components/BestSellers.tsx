import React, { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface Product {
  id: number;
  name: string;
  price: string;
  image: string;
}

const bestSellers: Product[] = [
  { id: 1, name: "Handmade Greeting Envelope", price: "₹149", image: "/Best-Sellers/envelope1.jpg" },
  { id: 2, name: "Decorative Pattern Envelope Set", price: "₹199", image: "/Best-Sellers/envelope2.webp" },
  { id: 3, name: "Floral Invitation Envelope", price: "₹179", image: "/Best-Sellers/envelope3.webp" },
  { id: 4, name: "Golden Foil Envelope", price: "₹199", image: "/Best-Sellers/envelope4.webp" },
  { id: 5, name: "Colorful Party Envelopes", price: "₹249", image: "/Best-Sellers/envelope5.webp" },
  { id: 6, name: "Vintage Decorative Envelope", price: "₹169", image: "/Best-Sellers/envelope6.webp" },
  { id: 7, name: "Shimmering Metallic Envelope", price: "₹229", image: "/Best-Sellers/envelope7.webp" },
  { id: 8, name: "Hand-painted Decorative Envelope", price: "₹299", image: "/Best-Sellers/envelope8.webp" },
  { id: 9, name: "Pastel Colored Envelopes Set", price: "₹219", image: "/Best-Sellers/envelope9.webp" },
  { id: 10, name: "Luxury Invitation Envelope", price: "₹349", image: "/Best-Sellers/envelope10.webp" },
  { id: 11, name: "Embossed Decorative Envelope", price: "₹259", image: "/Best-Sellers/envelope11.webp" },
  { id: 12, name: "Eco-friendly Kraft Envelope", price: "₹129", image: "/Best-Sellers/envelope12.webp" },
];

const BestSellers: React.FC = () => {
  const carouselRef = useRef<HTMLDivElement | null>(null);

  const scrollLeft = () => {
    if (carouselRef.current) {
      const width = carouselRef.current.clientWidth;
      carouselRef.current.scrollBy({ left: -width / 1.5, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (carouselRef.current) {
      const width = carouselRef.current.clientWidth;
      carouselRef.current.scrollBy({ left: width / 1.5, behavior: "smooth" });
    }
  };

  // -------------- Product Card UI ----------------
  // -------------- Product Card UI ----------------
const ProductCard = (product: Product) => (
  <div
    key={product.id}
    className="group min-w-[260px] flex-shrink-0 bg-white rounded-2xl 
    overflow-hidden transform hover:-translate-y-2 hover:scale-[1.03] 
    transition-all duration-300 cursor-pointer border border-gray-200"
  >
    {/* Product Image */}
    <div className="relative w-full h-64 overflow-hidden">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
      />

      {/* Floating Buttons (Desktop) */}
      <div className="hidden md:flex flex-col gap-2 absolute bottom-4 left-1/2 
      -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300">

        <button className="px-6 py-2 bg-red-600 text-white text-sm font-semibold rounded-full hover:bg-red-700 transition">
          Buy Now
        </button>

        <button className="px-6 py-2 bg-white text-red-600 border border-red-500 
        text-sm font-semibold rounded-full hover:bg-red-50 transition">
          Add to Cart
        </button>
      </div>
    </div>

    {/* Content */}
    <div className="p-4 text-center">
      <h3 className="text-lg font-semibold text-gray-800 line-clamp-2">{product.name}</h3>
      <p className="text-red-500 font-bold mt-2 text-xl">{product.price}</p>

      {/* Mobile Buttons */}
      <div className="mt-4 flex md:hidden flex-col items-center gap-2">

        <button className="w-full py-2 bg-red-600 text-white rounded-full font-semibold hover:bg-red-700 transition">
          Buy Now
        </button>

        <button className="w-full py-2 bg-white border border-red-500 text-red-600 
        rounded-full font-semibold hover:bg-red-50 transition">
          Add to Cart
        </button>
      </div>
    </div>
  </div>
);


  return (
    <section className="py-16 bg-gray-50 relative">
      <h2 className="text-4xl md:text-5xl font-bold mb-10 bg-gradient-to-r from-red-600 to-pink-600 bg-clip-text text-transparent text-center">
        Best Sellers
      </h2>

      {/* Mobile Carousel */}
      <div className="lg:hidden relative">
        <button
          onClick={scrollLeft}
          aria-label="Scroll Left"
          className="absolute left-2 top-1/2 -translate-y-1/2 bg-red-600 p-2 rounded-full shadow-lg z-10"
        >
          <ChevronLeft size={24} className="text-white" />
        </button>

        <button
          onClick={scrollRight}
          aria-label="Scroll Right"
          className="absolute right-2 top-1/2 -translate-y-1/2 bg-red-600 p-2 rounded-full shadow-lg z-10"
        >
          <ChevronRight size={24} className="text-white" />
        </button>

        <div
          ref={carouselRef}
          className="flex space-x-4 overflow-x-auto px-4 scrollbar-none snap-x snap-mandatory touch-pan-x"
        >
          {bestSellers.map((product) => ProductCard(product))}
        </div>
      </div>

      {/* Desktop Carousel */}
      <div className="hidden lg:flex relative">
        <button
          onClick={scrollLeft}
          aria-label="Scroll Left"
          className="absolute left-2 top-1/2 -translate-y-1/2 bg-white p-3 rounded-full shadow-lg hover:bg-red-500 hover:text-white transition-colors z-10"
        >
          <ChevronLeft size={24} />
        </button>

        <button
          onClick={scrollRight}
          aria-label="Scroll Right"
          className="absolute right-2 top-1/2 -translate-y-1/2 bg-white p-3 rounded-full shadow-lg hover:bg-red-500 hover:text-white transition-colors z-10"
        >
          <ChevronRight size={24} />
        </button>

        <div
          ref={carouselRef}
          className="flex overflow-x-auto space-x-6 snap-x snap-mandatory touch-pan-x scrollbar-none px-4 lg:px-0"
        >
          {bestSellers.map((product) => ProductCard(product))}
        </div>
      </div>

      {/* Hide scrollbar */}
      <style>{`
        .scrollbar-none::-webkit-scrollbar { display: none; }
        .scrollbar-none { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </section>
  );
};

export default BestSellers;
