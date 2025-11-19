// src/pages/ProductDetails.tsx
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import type { Product } from "../types/Product";
import { useProductById } from "../hooks/useProductById";
import envelopesFaqs from "../data/faqs/envelopesFaqs";
import envelopesReviews from "../data/reviews/envelopesReviews";

import { useCartStore } from "../store/cartStore";


/* motion(Link) FIX */
const MotionLink = motion(Link);




/* Slug Helper */
const toSlug = (text: string) =>
  text.toLowerCase().trim().replace(/\s+/g, "-");

/* Stars Component */
const Stars = ({ value }: { value: number }) => {
  const full = Math.floor(value);
  const half = value - full >= 0.5;

  return (
    <div className="flex items-center gap-0.5 text-yellow-400">
      {Array.from({ length: full }).map((_, i) => <span key={i}>★</span>)}
      {half && <span>☆</span>}
      {Array.from({ length: 5 - full - (half ? 1 : 0) }).map((_, i) => (
        <span key={i} className="text-gray-300">★</span>
      ))}
    </div>
  );
};

/* Related Product Card */
const RelatedCard = ({ product }: { product: Product }) => (
  <MotionLink
    to={`/product/${product._id}`}
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.97 }}
    className="rounded-xl border bg-white shadow-sm p-3"
  >
    <div className="w-full h-36 overflow-hidden rounded-md">
      <img src={product.images[0]?.url} className="w-full h-full object-cover" />
    </div>
    <h4 className="mt-2 text-sm font-medium line-clamp-2">{product.name}</h4>
    <p className="text-red-600 font-semibold mt-1">₹{product.price}</p>
  </MotionLink>
);

/* Skeletons */
const GallerySkeleton = () => (
  <div className="animate-pulse space-y-3">
    <div className="rounded-2xl bg-gray-200 h-96 w-full" />
    <div className="grid grid-cols-5 gap-3">
      {Array.from({ length: 5 }).map((_, i) => (
        <div key={i} className="bg-gray-200 h-20 rounded-md" />
      ))}
    </div>
  </div>
);

const InfoSkeleton = () => (
  <div className="animate-pulse space-y-4">
    <div className="h-8 w-3/4 bg-gray-200 rounded" />
    <div className="h-6 w-1/4 bg-gray-200 rounded" />
    <div className="h-40 bg-gray-200 rounded mt-4" />
  </div>
);

/* ========================
   MAIN COMPONENT
   ======================== */
const ProductDetails = () => {
  const navigate = useNavigate();
  const { product, related } = useProductById();
  const addToCart = useCartStore((state) => state.addToCart);
 // ✅ Correct Location

  const [zoomImage, setZoomImage] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [activeThumb, setActiveThumb] = useState(0);
  const [selectedFaqIndex, setSelectedFaqIndex] = useState<number | null>(null);
  const [tab, setTab] = useState<"description" | "reviews" | "faqs">("description");

  /* Loading State */
  if (product === undefined) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <GallerySkeleton />
          <InfoSkeleton />
        </div>
      </div>
    );
  }

  /* Product Not Found */
  if (product === null) {
    return (
      <div className="text-center py-20">
        <h2 className="text-xl font-semibold">Product Not Found</h2>
        <button
          onClick={() => navigate(-1)}
          className="mt-4 px-4 py-2 bg-gray-200 rounded-lg"
        >
          Go Back
        </button>
      </div>
    );
  }

  /* Product Exists */
  const reviews = envelopesReviews[product._id] ?? [];
  const faqs = envelopesFaqs;

  const avgRating = reviews.length
    ? +(reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1)
    : product.ratings ?? 0;

  const fadeIn = {
    initial: { opacity: 0, y: 6 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0 },
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">

      {/* BREADCRUMB */}
      <nav className="text-sm text-gray-500 mb-6 flex items-center gap-1 flex-wrap">
        <Link to="/" className="hover:text-red-600">Home</Link>
        <span>/</span>
        <Link
          to={`/category/${toSlug(product.category)}`}
          className="hover:text-red-600 capitalize"
        >
          {product.category}
        </Link>
        <span>/</span>
        <span className="text-gray-900 capitalize">{product.name}</span>
      </nav>

      {/* Main Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

        {/* GALLERY */}
        <motion.div layout>
          <div className="rounded-xl overflow-hidden border h-96">
            <img
              src={product.images[activeThumb]?.url}
              className="w-full h-full object-cover cursor-zoom-in"
              onClick={() => setZoomImage(product.images[activeThumb]?.url)}
            />
          </div>

          {/* Thumbnails */}
          <div className="grid grid-cols-5 gap-3 mt-3">
            {product.images.map((img, i) => (
              <motion.button
                key={i}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setActiveThumb(i)}
                className={`border rounded-md h-20 overflow-hidden ${
                  i === activeThumb ? "ring-2 ring-red-500" : ""
                }`}
              >
                <img src={img.url} className="h-full w-full object-cover" />
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* INFO */}
        <motion.div variants={fadeIn} initial="initial" animate="animate">
          <h1 className="text-3xl font-bold">{product.name}</h1>

          <div className="flex items-center gap-4 mt-3">
            <p className="text-red-600 text-3xl font-bold">₹{product.price}</p>
            <div className="flex items-center gap-2">
              <Stars value={avgRating} />
              <span className="text-sm text-gray-600">({reviews.length} reviews)</span>
            </div>
          </div>

          <p className="mt-4 text-gray-700 leading-relaxed">{product.description}</p>

          {/* Quantity */}
          <div className="mt-6">
            <h3 className="font-medium mb-1">Quantity</h3>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setQuantity(q => Math.max(1, q - 1))}
                className="px-3 py-2 border rounded"
              >
                -
              </button>
              <input
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
                className="w-16 text-center border rounded py-2"
              />
              <button
                onClick={() => setQuantity(q => q + 1)}
                className="px-3 py-2 border rounded"
              >
                +
              </button>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex gap-4 mt-6">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="w-full bg-red-600 text-white py-3 rounded-lg"
            >
              Buy Now
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => addToCart(product, quantity)}
              className="w-full border border-red-500 text-red-600 py-3 rounded-lg"
            >
              Add to Cart
            </motion.button>

          </div>
        </motion.div>
      </div>

      {/* Tabs */}
      <div className="mt-10">
        <div className="flex gap-6 border-b pb-3">
          <button className={tab === "description" ? "text-red-600 border-b-2 border-red-600 pb-1" : ""}
            onClick={() => setTab("description")}>
            Description
          </button>

          <button className={tab === "reviews" ? "text-red-600 border-b-2 border-red-600 pb-1" : ""}
            onClick={() => setTab("reviews")}>
            Reviews
          </button>

          <button className={tab === "faqs" ? "text-red-600 border-b-2 border-red-600 pb-1" : ""}
            onClick={() => setTab("faqs")}>
            FAQs
          </button>
        </div>

        <AnimatePresence>
          {tab === "description" && (
            <motion.div key="desc" variants={fadeIn} initial="initial" animate="animate" exit="exit" className="mt-6">
              {product.description}
            </motion.div>
          )}

          {tab === "reviews" && (
            <motion.div key="reviews" variants={fadeIn} initial="initial" animate="animate" exit="exit"
              className="mt-6 space-y-4">
              {reviews.map((r, i) => (
                <div key={i} className="border rounded-lg p-4">
                  <div className="flex justify-between">
                    <div>
                      <p className="font-medium">{r.name}</p>
                      <p className="text-xs text-gray-500">{r.date}</p>
                    </div>
                    <span className="text-yellow-500 font-bold">{r.rating}★</span>
                  </div>
                  <p className="mt-2">{r.comment}</p>
                </div>
              ))}
            </motion.div>
          )}

          {tab === "faqs" && (
            <motion.div key="faqs" variants={fadeIn} initial="initial" animate="animate" exit="exit"
              className="mt-6 space-y-4">
              {faqs.map((f, i) => (
                <div key={i} className="border rounded-lg p-4">
                  <button
                    onClick={() => setSelectedFaqIndex(selectedFaqIndex === i ? null : i)}
                    className="w-full flex justify-between"
                  >
                    <span className="font-medium">{f.question}</span>
                    <span>{selectedFaqIndex === i ? "-" : "+"}</span>
                  </button>

                  <AnimatePresence>
                    {selectedFaqIndex === i && (
                      <motion.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mt-2 text-gray-700"
                      >
                        {f.answer}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </motion.div>
          )}

        </AnimatePresence>
      </div>

      {/* Related Products */}
      <h3 className="text-xl font-semibold mt-12 mb-4">Related Products</h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {related.map((p) => (
          <RelatedCard key={p._id} product={p} />
        ))}
      </div>

      {/* Zoom Modal */}
      <AnimatePresence>
        {zoomImage && (
          <motion.div
            className="fixed inset-0 bg-black/70 flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomImage(null)}
          >
            <motion.img
              src={zoomImage}
              className="max-w-3xl max-h-[80vh] rounded-lg"
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
            />
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default ProductDetails;
