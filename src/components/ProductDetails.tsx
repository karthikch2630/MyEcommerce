// src/pages/ProductDetails.tsx
import React, { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import type { Product, ProductFAQ, ProductReview } from "../types/Product";
import { useProductById } from "../hooks/useProductById";
import envelopesFaqs from "../data/faqs/envelopesFaqs";
import envelopesReviews from "../data/reviews/envelopesReviews";

// small RelatedCard component
const RelatedCard: React.FC<{ product: Product }> = ({ product }) => (
  <Link to={`/product/${product._id}`} className="block">
    <div className="bg-white rounded-lg border hover:shadow-md transition p-2 h-full">
      <div className="w-full h-28 overflow-hidden rounded-md">
        <img src={product.images[0].url} alt={product.name} className="w-full h-full object-cover" />
      </div>
      <div className="mt-2 text-sm">
        <p className="font-medium text-gray-800 line-clamp-2">{product.name}</p>
        <p className="text-red-600 font-semibold mt-1">₹{product.price}</p>
      </div>
    </div>
  </Link>
);

// rating stars helper
const Stars: React.FC<{ value: number }> = ({ value }) => {
  const full = Math.floor(value);
  const half = value - full >= 0.5;
  return (
    <div className="flex items-center text-yellow-500">
      {Array.from({ length: full }).map((_, i) => <span key={i}>★</span>)}
      {half && <span>☆</span>}
      {Array.from({ length: Math.max(0, 5 - full - (half ? 1 : 0)) }).map((_, i) => <span key={i} className="text-gray-300">★</span>)}
    </div>
  );
};

const ProductDetails: React.FC = () => {
  const navigate = useNavigate();
  const { product, related } = useProductById();
  const [zoomImage, setZoomImage] = useState<string | null>(null);
  const [quantity, setQuantity] = useState<number>(1);
  const [selectedFaqIndex, setSelectedFaqIndex] = useState<number | null>(null);

  // load reviews for this product (if category is envelopes)
  const reviews: ProductReview[] = useMemo(() => {
    if (!product) return [];
    if (product.category.toLowerCase() === "luxury" || product.category.toLowerCase() === "premium" || product.category.toLowerCase() === "kids" || product.category.toLowerCase() === "handmade" || product.category.toLowerCase() === "eco" || product.category.toLowerCase() === "colorful" || product.category.toLowerCase() === "wedding") {
      // those are envelope categories in our dataset — map by id
      return envelopesReviews[product._id] ?? [];
    }
    return [];
  }, [product]);

  // FAQs for envelopes category (shared)
  const faqs: ProductFAQ[] = useMemo(() => {
    if (!product) return [];
    // show envelope faqs for all envelope products (you can customize per product)
    return envelopesFaqs;
  }, [product]);

  useEffect(() => {
    // close zoom on Escape
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setZoomImage(null); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    // reset qty when product changes
    setQuantity(1);
  }, [product?._id]);

  if (!product) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <h2 className="text-xl font-semibold text-gray-700 mb-4">Product not found</h2>
        <div className="flex justify-center gap-3">
          <button onClick={() => navigate(-1)} className="px-4 py-2 rounded bg-gray-100 hover:bg-gray-200">Go Back</button>
          <Link to="/" className="px-4 py-2 rounded bg-red-600 text-white hover:bg-red-700">Home</Link>
        </div>
      </div>
    );
  }

  const avgRating = useMemo(() => {
    if (!reviews.length) return product.ratings ?? 0;
    const sum = reviews.reduce((s, r) => s + r.rating, 0);
    return +(sum / reviews.length).toFixed(1);
  }, [reviews, product]);

  const increase = () => setQuantity((q) => q + 1);
  const decrease = () => setQuantity((q) => Math.max(1, q - 1));
  const onQtyInput = (val: string) => {
    const n = Number(val);
    setQuantity(Number.isFinite(n) && n >= 1 ? Math.floor(n) : 1);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      {/* Breadcrumbs */}
      <nav className="text-sm mb-6 text-gray-600">
        <Link to="/" className="hover:underline">Home</Link>
        <span className="mx-2">/</span>
        <Link to={`/category/${product.category.toLowerCase().replace(/\s+/g, "-")}`} className="hover:underline">
          {product.category}
        </Link>
        <span className="mx-2">/</span>
        <span className="text-gray-800 font-medium">{product.name}</span>
      </nav>

      {/* Top row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          {/* Main image */}
          <div className="w-full h-96 rounded-xl overflow-hidden border">
            <img
              src={product.images[0].url}
              alt={product.name}
              className="w-full h-full object-cover cursor-zoom-in"
              onClick={() => setZoomImage(product.images[0].url)}
            />
          </div>

          {/* thumbnails */}
          {product.images.length > 1 && (
            <div className="mt-3 grid grid-cols-4 gap-3">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setZoomImage(img.url)}
                  className="w-full h-20 overflow-hidden rounded-md border"
                  aria-label={`View image ${i + 1}`}
                >
                  <img src={img.url} alt={`${product.name} ${i + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div>
          <h1 className="text-2xl md:text-3xl font-semibold text-gray-900">{product.name}</h1>

          <div className="flex items-center gap-4 mt-3">
            <p className="text-red-600 text-2xl font-bold">₹{product.price}</p>
            <div className="flex items-center gap-2">
              <Stars value={avgRating} />
              <span className="text-sm text-gray-600">({reviews.length} reviews)</span>
            </div>
          </div>

          <p className="mt-6 text-gray-700 leading-relaxed">
            {product.description ?? "No description available."}
          </p>

          {/* qty + actions */}
          <div className="mt-6 flex flex-col sm:flex-row gap-3 items-start">
            <div className="flex items-center gap-2">
              <button onClick={decrease} className="px-3 py-2 border rounded-lg">−</button>
              <input
                aria-label="Quantity"
                value={String(quantity)}
                onChange={(e) => onQtyInput(e.target.value)}
                className="w-16 text-center px-2 py-2 border rounded-lg"
                inputMode="numeric"
                pattern="[0-9]*"
              />
              <button onClick={increase} className="px-3 py-2 border rounded-lg">+</button>
            </div>

            <div className="flex gap-3 w-full sm:w-auto">
              <button className="px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 w-full">Buy Now</button>
              <button className="px-6 py-3 border border-red-500 text-red-600 rounded-lg hover:bg-red-50 w-full">Add to Cart</button>
            </div>
          </div>

          {/* meta */}
          <div className="mt-5 text-xs text-gray-500">
            <p>Category: <strong>{product.category}</strong></p>
            <p>SKU: <strong>{product._id}</strong></p>
            <p className="mt-2">Availability: <span className="text-green-600">In Stock</span></p>
          </div>
        </div>
      </div>

      {/* FAQs + Reviews + Related */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-10">
        {/* FAQs & Reviews area (2 cols on large) */}
        <div className="lg:col-span-2 space-y-6">
          {/* FAQs */}
          <section className="bg-white border rounded-lg p-4">
            <h3 className="text-lg font-semibold mb-3">Frequently Asked Questions</h3>
            <div className="divide-y">
              {faqs.map((f, i) => (
                <div key={i} className="py-3">
                  <button
                    onClick={() => setSelectedFaqIndex(selectedFaqIndex === i ? null : i)}
                    className="w-full text-left flex justify-between items-center"
                    aria-expanded={selectedFaqIndex === i}
                  >
                    <span className="font-medium text-gray-800">{f.question}</span>
                    <span className="text-gray-500">{selectedFaqIndex === i ? "−" : "+"}</span>
                  </button>
                  {selectedFaqIndex === i && (
                    <p className="mt-2 text-gray-600">{f.answer}</p>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Reviews */}
          <section className="bg-white border rounded-lg p-4">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-semibold">Reviews</h3>
              <div className="text-sm text-gray-600">Avg. rating: <strong>{avgRating}</strong></div>
            </div>

            <div className="mt-4 space-y-4">
              {reviews.length === 0 && (
                <p className="text-gray-500">No reviews yet. Be the first to review!</p>
              )}

              {reviews.map((r, idx) => (
                <div key={idx} className="border rounded p-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">{r.name}</p>
                      <p className="text-xs text-gray-500">{r.date}</p>
                    </div>
                    <div className="text-yellow-500 font-semibold">{r.rating}★</div>
                  </div>
                  <p className="mt-2 text-gray-700">{r.comment}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Related products (right column on large) */}
        <aside className="bg-white border rounded-lg p-4">
          <h3 className="text-lg font-semibold mb-4">Related products</h3>
          <div className="grid grid-cols-2 gap-3">
            {related.length === 0 && <p className="text-gray-500 col-span-2">No related products found.</p>}
            {related.map((p) => <RelatedCard key={p._id} product={p} />)}
          </div>
        </aside>
      </div>

      {/* Zoom Modal */}
      {zoomImage && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
          onClick={() => setZoomImage(null)}
        >
          <div onClick={(e) => e.stopPropagation()} className="max-w-4xl w-full rounded-lg overflow-hidden bg-white">
            <div className="flex justify-end p-2">
              <button onClick={() => setZoomImage(null)} className="px-3 py-1 rounded bg-gray-100 hover:bg-gray-200">Close</button>
            </div>
            <div className="p-4">
              <img src={zoomImage} alt="zoom" className="w-full h-[60vh] object-contain" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetails;
