// src/pages/ProductDetails.tsx
import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useProductById } from "../hooks/useProductById";
import type { Product } from "../types/Product";

const RelatedCard: React.FC<{ product: Product }> = ({ product }) => {
  return (
    <Link to={`/product/${product._id}`} className="block">
      <div className="bg-white rounded-lg border hover:shadow-md transition p-2">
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
};

const ProductDetails: React.FC = () => {
  const navigate = useNavigate();
  const { product, related } = useProductById();
  const [zoomImage, setZoomImage] = useState<string | null>(null);

  // close zoom on Esc
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setZoomImage(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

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

      {/* Top row: images + info */}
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

          {/* Thumbnails */}
          {product.images.length > 1 && (
            <div className="mt-3 grid grid-cols-4 gap-3">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setZoomImage(img.url)}
                  className="w-full h-20 overflow-hidden rounded-md border"
                >
                  <img src={img.url} alt={`thumb-${i}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div>
          <h1 className="text-2xl md:text-3xl font-semibold text-gray-900">{product.name}</h1>

          <div className="flex items-center gap-4 mt-3">
            <p className="text-red-600 text-2xl font-bold">₹{product.price}</p>
            <p className="text-sm text-yellow-500 font-medium">⭐ {product.ratings}</p>
            <p className="text-sm text-gray-500">• {product.category}</p>
          </div>

          <p className="mt-6 text-gray-700 leading-relaxed">
            {("description" in product && product.description) ? product.description : "No description available for this product."}
          </p>

          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <button className="px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 w-full sm:w-auto">Buy Now</button>
            <button className="px-6 py-3 border border-red-500 text-red-600 rounded-lg hover:bg-red-50 w-full sm:w-auto">Add to Cart</button>
            <button onClick={() => navigator.share?.({ title: product.name, text: product.description ?? product.name })} className="px-4 py-3 border rounded-lg hidden sm:inline-block">
              Share
            </button>
          </div>

          {/* small meta */}
          <div className="mt-5 text-xs text-gray-500">
            <p>Category: <strong>{product.category}</strong></p>
            <p>SKU: <strong>{product._id}</strong></p>
            <p className="mt-2">Availability: <span className="text-green-600">In Stock</span></p>
          </div>
        </div>
      </div>

      {/* Related products */}
      {related.length > 0 && (
        <section className="mt-12">
          <h2 className="text-lg font-semibold mb-4">Related products</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {related.map((p) => <RelatedCard key={p._id} product={p} />)}
          </div>
        </section>
      )}

      {/* Zoom Modal */}
      {zoomImage && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
          onClick={() => setZoomImage(null)}
        >
          <div onClick={(e) => e.stopPropagation()} className="max-w-4xl w-full">
            <div className="bg-white rounded-lg overflow-hidden">
              <div className="flex justify-end p-2">
                <button onClick={() => setZoomImage(null)} className="px-3 py-1 rounded bg-gray-100 hover:bg-gray-200">Close</button>
              </div>
              <div className="p-4">
                <img src={zoomImage} alt="zoom" className="w-full h-[60vh] object-contain" />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetails;
