import { Link } from "react-router-dom";
import { Heart, ShoppingCart } from "lucide-react";
import { useWishlistStore } from "../store/wishlistStore";
import { useCartStore } from "../store/cartStore";
import toast from "react-hot-toast";
import { useState } from "react";

const WishlistPage = () => {
  const wishlist = useWishlistStore((s) => s.wishlist);
  const toggleWishlist = useWishlistStore((s) => s.toggleWishlist);
  const addToCart = useCartStore((s) => s.addToCart);

  const [sort, setSort] = useState("newest");

  // Sorting logic
  const sortedWishlist = [...wishlist].sort((a, b) => {
    if (sort === "low") return a.price - b.price;
    if (sort === "high") return b.price - a.price;
    return b._id.localeCompare(a._id); // newest
  });

  // Move-to-cart animation
  const animateMove = (id: string) => {
    const el = document.getElementById("wish-" + id);
    if (!el) return;

    el.animate(
      [
        { transform: "scale(1)", opacity: 1 },
        { transform: "scale(0.8)", opacity: 0.5 },
        { transform: "scale(0.5)", opacity: 0 },
      ],
      { duration: 300, easing: "ease-in-out" }
    );
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">My Wishlist</h1>

        {wishlist.length > 0 && (
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="border px-3 py-2 rounded-lg text-gray-700"
          >
            <option value="newest">Newest</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
          </select>
        )}
      </div>

      {/* EMPTY STATE */}
      {wishlist.length === 0 && (
        <div className="text-center py-20">
          <Heart className="w-12 h-12 mx-auto text-red-400 opacity-70" />
          <h2 className="text-xl font-semibold mt-4">Your wishlist is empty</h2>
          <p className="text-gray-600 mt-2">Start adding your favourite items!</p>

          <Link
            to="/"
            className="mt-6 inline-block bg-red-600 text-white px-6 py-3 rounded-lg shadow hover:bg-red-700 transition"
          >
            Continue Shopping
          </Link>
        </div>
      )}

      {/* GRID */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
        {sortedWishlist.map((product) => (
          <div
            key={product._id}
            id={`wish-${product._id}`}
            className="bg-white border rounded-xl overflow-hidden shadow-sm hover:shadow-md transition relative"
          >
            {/* Remove Button */}
            <button
              onClick={() => {
                toggleWishlist(product);
                toast.success("Removed from wishlist");
              }}
              className="absolute top-3 right-3 w-9 h-9 bg-white shadow rounded-full flex items-center justify-center"
            >
              <Heart className="w-5 h-5 text-red-600 fill-red-600" />
            </button>

            {/* Image */}
            <Link to={`/product/${product._id}`}>
              <img
                src={product.images[0].url}
                className="w-full h-56 object-cover"
              />
            </Link>

            {/* Info */}
            <div className="p-3 text-center">
              <h3 className="text-sm font-semibold line-clamp-2 h-10">
                {product.name}
              </h3>

              {/* Price */}
              <p className="text-red-600 font-bold text-lg mt-1">
                ₹{product.salePrice || product.price}
              </p>

              {/* Add to Cart */}
              <button
                onClick={() => {
                  animateMove(product._id);

                  setTimeout(() => {
                    toggleWishlist(product);
                    addToCart(product, 1);
                    toast.success("Moved to cart");
                  }, 250);
                }}
                className="mt-3 w-full bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 flex items-center justify-center gap-2"
              >
                <ShoppingCart className="w-5 h-5" />
                Move to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WishlistPage;
