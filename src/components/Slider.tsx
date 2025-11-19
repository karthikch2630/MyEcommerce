import React, { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { Variants } from "framer-motion";

interface Slide {
  id: number;
  image: string;
  buttonText: string;
}

const slides: Slide[] = [
  { id: 1, image: "/slides/slide1.webp", buttonText: "Shop Envelopes" },
  { id: 2, image: "/slides/slide2.webp", buttonText: "Explore Cards" },
  { id: 3, image: "/slides/slide3.webp", buttonText: "Decorative Letters" },
  { id: 4, image: "/slides/slide1.webp", buttonText: "View Accessories" },
];

const Slider: React.FC = () => {
  const [current, setCurrent] = useState<number>(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const cardGradient = "bg-gradient-to-br from-red-400 to-pink-500 text-white";

  const imageVariants: Variants = {
    enter: { x: 50, opacity: 0 },
    center: { x: 0, opacity: 1 },
    exit: { x: -50, opacity: 0 },
  };

  const buttonVariants: Variants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.5 } },
  };

  return (
    <div className="w-full">

      {/* --------------------------------------- */}
      {/*              MOBILE LAYOUT             */}
      {/* --------------------------------------- */}
      <div className="flex flex-col md:hidden gap-4">
        <div className="relative w-full h-[50vh] overflow-hidden bg-gray-100 rounded-2xl shadow-lg">

          <AnimatePresence>
            {slides.map(
              (slide, index) =>
                index === current && (
                  <motion.div
                    key={slide.id}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    variants={imageVariants}
                    transition={{ duration: 0.8 }}
                    className="absolute top-0 left-0 w-full h-full overflow-hidden rounded-2xl pointer-events-none"
                  >
                    <img
                      src={slide.image}
                      alt={`Slide ${slide.id}`}
                      className="w-full h-full object-cover rounded-2xl pointer-events-none"
                    />

                    <motion.div
                      className="absolute bottom-6 left-1/2 transform -translate-x-1/2 pointer-events-auto"
                      initial="hidden"
                      animate="visible"
                      variants={buttonVariants}
                    >
                      <button className="px-4 py-2 bg-red-600 text-white font-semibold rounded-full shadow-lg hover:bg-red-700 transition-all cursor-pointer">
                        {slide.buttonText}
                      </button>
                    </motion.div>
                  </motion.div>
                )
            )}
          </AnimatePresence>

        </div>

        {/* Gradient Cards */}
        <div className="flex flex-col gap-4">
          <div
            className={`flex-1 rounded-2xl flex flex-col items-center justify-center p-4 cursor-pointer bg-gradient-to-br from-red-400 via-pink-500 to-red-500 shadow-lg transform transition-all duration-500 hover:scale-105 hover:shadow-2xl`}
          >
            <h2 className="text-xl font-bold mb-2 text-white">New Arrivals</h2>
            <p className="text-white text-sm text-center">
              Discover our latest collection of decorative stationery items.
            </p>
            <button className="mt-3 px-4 py-2 bg-white text-red-600 font-medium rounded-full hover:bg-gray-100 transition-colors">
              Explore Now
            </button>
          </div>

          <div
            className={`flex-1 rounded-2xl flex flex-col items-center justify-center p-4 cursor-pointer bg-gradient-to-br from-red-400 via-pink-500 to-red-500 shadow-lg transform transition-all duration-500 hover:scale-105 hover:shadow-2xl`}
          >
            <h2 className="text-xl font-bold mb-2 text-white">Special Offers</h2>
            <p className="text-white text-sm text-center">
              Grab festive discounts on envelopes, cards, and more!
            </p>
            <button className="mt-3 px-4 py-2 bg-white text-red-600 font-medium rounded-full hover:bg-gray-100 transition-colors">
              Shop Now
            </button>
          </div>
        </div>
      </div>

      {/* --------------------------------------- */}
      {/*        DESKTOP / TABLET LAYOUT          */}
      {/* --------------------------------------- */}
      <div className="hidden md:flex flex-col md:flex-row gap-4 h-[70vh]">
        <div className="relative w-full md:w-3/4 h-[60vh] md:h-full overflow-hidden bg-gray-100 rounded-2xl shadow-lg">

          <AnimatePresence>
            {slides.map(
              (slide, index) =>
                index === current && (
                  <motion.div
                    key={slide.id}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    variants={imageVariants}
                    transition={{ duration: 0.8 }}
                    className="absolute top-0 left-0 w-full h-full overflow-hidden rounded-2xl pointer-events-none"
                  >
                    <img
                      src={slide.image}
                      alt={`Slide ${slide.id}`}
                      className="w-full h-full object-cover rounded-2xl pointer-events-none"
                    />

                    <motion.div
                      className="absolute bottom-8 left-1/2 transform -translate-x-1/2 pointer-events-auto"
                      initial="hidden"
                      animate="visible"
                      variants={buttonVariants}
                    >
                      <button className="px-6 py-2 md:px-8 md:py-3 bg-red-600 text-white font-semibold rounded-full shadow-lg hover:bg-red-700 transition-all cursor-pointer">
                        {slide.buttonText}
                      </button>
                    </motion.div>
                  </motion.div>
                )
            )}
          </AnimatePresence>

        </div>

        <div className="flex flex-col justify-between w-full md:w-1/4 h-[40vh] md:h-full gap-4">
          <motion.div
            className={`flex-1 shadow-lg rounded-2xl flex flex-col items-center justify-center p-4 cursor-pointer hover:scale-105 transition-transform ${cardGradient}`}
            whileHover={{ scale: 1.05 }}
          >
            <h2 className="text-xl md:text-2xl font-bold mb-2">New Arrivals</h2>
            <p className="text-white text-sm md:text-base text-center">
              Discover our latest collection of decorative stationery items.
            </p>
            <button className="mt-3 px-4 py-2 bg-white text-red-600 font-medium rounded-full hover:bg-gray-100 transition-all">
              Explore Now
            </button>
          </motion.div>

          <motion.div
            className={`flex-1 shadow-lg rounded-2xl flex flex-col items-center justify-center p-4 cursor-pointer hover:scale-105 transition-transform ${cardGradient}`}
            whileHover={{ scale: 1.05 }}
          >
            <h2 className="text-xl md:text-2xl font-bold mb-2">Special Offers</h2>
            <p className="text-white text-sm md:text-base text-center">
              Grab festive discounts on envelopes, cards, and more!
            </p>
            <button className="mt-3 px-4 py-2 bg-white text-red-600 font-medium rounded-full hover:bg-gray-100 transition-all">
              Shop Now
            </button>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Slider;
