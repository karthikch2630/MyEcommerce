
import { Link } from "react-router-dom";
import { useCartStore } from "../store/cartStore";
import { Trash2 } from "lucide-react";

const CartPage = () => {
  const cart = useCartStore((state) => state.cart);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeFromCart);

  // Calculate subtotal
  const subtotal = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  if (cart.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-semibold text-gray-700">Your cart is empty</h2>
        <p className="text-gray-500 mt-2">Looks like you haven’t added any products.</p>

        <Link
          to="/"
          className="inline-block mt-6 px-6 py-3 bg-red-600 text-white rounded-lg shadow hover:bg-red-700"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-6">Your Cart</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* LEFT - CART ITEMS */}
        <div className="lg:col-span-2 space-y-4">
          {cart.map((item) => (
            <div
              key={item.product._id}
              className="flex items-center bg-white shadow rounded-lg p-4 gap-4"
            >
              {/* Product Image */}
              <img
                src={item.product.images[0]?.url}
                className="w-24 h-24 rounded-lg object-cover border"
              />

              {/* Product Info */}
              <div className="flex-1">
                <h3 className="font-semibold text-lg">{item.product.name}</h3>
                <p className="text-red-600 font-bold text-md">
                  ₹{item.product.price}
                </p>

                {/* Quantity Controls */}
                <div className="flex items-center gap-3 mt-3">
                  <button
                    onClick={() =>
                      updateQuantity(item.product._id, item.quantity - 1)
                    }
                    className="px-3 py-1 border rounded hover:bg-gray-100"
                  >
                    -
                  </button>

                  <input
                    type="number"
                    value={item.quantity}
                    min={1}
                    onChange={(e) =>
                      updateQuantity(
                        item.product._id,
                        Math.max(1, Number(e.target.value))
                      )
                    }
                    className="w-14 text-center border rounded py-1"
                  />

                  <button
                    onClick={() =>
                      updateQuantity(item.product._id, item.quantity + 1)
                    }
                    className="px-3 py-1 border rounded hover:bg-gray-100"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* DELETE BUTTON */}
              <button
                onClick={() => removeItem(item.product._id)}
                className="text-gray-500 hover:text-red-600 transition"
              >
                <Trash2 className="w-6 h-6" />
              </button>
            </div>
          ))}
        </div>

        {/* RIGHT - SUMMARY */}
        <div className="bg-white shadow rounded-lg p-6 h-fit sticky top-20">
          <h3 className="text-xl font-semibold mb-4">Order Summary</h3>

          <div className="flex justify-between text-gray-700 mb-3">
            <span>Subtotal</span>
            <span className="font-medium">₹{subtotal.toFixed(2)}</span>
          </div>

          <div className="flex justify-between text-gray-700 mb-3">
            <span>Shipping</span>
            <span className="font-medium text-green-600">FREE</span>
          </div>

          <div className="flex justify-between text-lg font-bold mt-4 border-t pt-4">
            <span>Total</span>
            <span>₹{subtotal.toFixed(2)}</span>
          </div>

                  <Link to="/checkout" className="block w-full">
                      <button
                          className="w-full mt-6 bg-red-600 text-white py-3 rounded-lg shadow hover:bg-red-700 transition"
                      >
                          Proceed to Checkout
                      </button>
                  </Link>


          <Link
            to="/"
            className="block text-center mt-4 text-sm text-red-600 hover:underline"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
