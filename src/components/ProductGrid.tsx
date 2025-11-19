import { Link } from "react-router-dom";
import { Heart, Eye } from "lucide-react";
import { useCartStore } from "../store/cartStore";
import { useWishlistStore } from "../store/wishlistStore";
import toast from "react-hot-toast";
import { getSalePrice } from "../utils/priceUtils";
import type { Product } from "../types/Product";
import { useState } from "react";

const ProductGrid = ({ products }: { products: Product[] }) => {
  const addToCart = useCartStore((s) => s.addToCart);
  const toggleWishlist = useWishlistStore((s) => s.toggleWishlist);
  const wishlist = useWishlistStore((s) => s.wishlist);

  const [quickProduct, setQuickProduct] = useState<Product | null>(null);



  return (
    <>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-6">
        {products.map((p) => {
          const sale = p.salePrice || getSalePrice(p.price);
          const isWish = wishlist.some((w) => w._id === p._id);

          return (
            <div
              key={p._id}
              className="group bg-white rounded-xl border overflow-hidden shadow-sm hover:shadow-xl transition-all relative"
            >
              {/* Wishlist */}
              <button
                onClick={(e) => {
                  e.preventDefault();
                  toggleWishlist(p);
                  toast.success(isWish ? "Removed from wishlist" : "Added to wishlist");
                }}
                className="
    absolute top-3 right-3 
    w-9 h-9 
    flex items-center justify-center
    bg-white shadow-md 
    rounded-full 
    z-20
    transition 
    hover:shadow-lg
  "
              >
                <Heart
                  className={`
      w-5 h-5 
      transition 
      ${isWish ? "text-red-600 fill-red-600" : "text-gray-700"}
    `}
                />
              </button>


              {/* Stock Badge */}
              {/* <div className="absolute top-3 left-3">
                
              </div> */}

              <Link to={`/product/${p._id}`}>
                <div className="w-full h-60 overflow-hidden">
                  <img
                    src={p.images[0].url}
                    className="w-full h-full object-cover group-hover:scale-110 transition-all"
                  />
                </div>
              </Link>

              <div className="p-4 text-center space-y-1">
                <h3 className="text-sm font-semibold text-gray-800 line-clamp-2">
                  {p.name}
                </h3>

                {/* Price */}
                <div className="flex justify-center gap-2 items-center">
                  <p className="text-red-600 font-bold text-lg">₹{sale}</p>
                  <p className="text-gray-500 text-sm line-through">₹{p.price}</p>
                </div>

                {/* Buttons */}
                <div className="mt-3 flex gap-2">
                  <button
                    onClick={() => {
                      addToCart(p, 1);
                      toast.success("Added to cart");
                    }}
                    className="flex-1 bg-red-600 text-white py-2 rounded-lg hover:bg-red-700"
                  >
                    Add to Cart
                  </button>

                  <button
                    onClick={() => setQuickProduct(p)}
                    className="px-3 bg-gray-100 rounded-lg hover:bg-gray-200"
                  >
                    <Eye className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* QUICK VIEW MODAL */}
      {quickProduct && (
        <div
          className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4"
          onClick={() => setQuickProduct(null)}
        >
          <div
            className="bg-white w-full max-w-lg rounded-xl p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={quickProduct.images[0].url}
              className="w-full h-60 object-cover rounded-lg"
            />
            <h2 className="text-xl font-semibold mt-4">{quickProduct.name}</h2>
            <p className="text-gray-600">{quickProduct.description}</p>

            <div className="flex justify-end mt-4">
              <button
                onClick={() => setQuickProduct(null)}
                className="px-4 py-2 bg-red-600 text-white rounded-lg"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ProductGrid;
