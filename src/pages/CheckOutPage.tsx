import React, { useState } from "react";
import { useCartStore } from "../store/cartStore";
import { Link, useNavigate } from "react-router-dom";

const CheckoutPage = () => {
  const cart = useCartStore((state) => state.cart);
  const clearCart = useCartStore((state) => state.clearCart);
  const navigate = useNavigate();

  const subtotal = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    pincode: "",
    state: "",
    payment: "cod",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const placeOrder = () => {
    // simple validation
    if (!form.name || !form.phone || !form.address || !form.city || !form.pincode) {
      alert("Please fill all required fields.");
      return;
    }

    // Save order to backend (optional)
    // For now, simulate success
    clearCart();
    alert("Order placed successfully!");

    navigate("/orders");
  };

  if (cart.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-semibold text-gray-700">Your cart is empty</h2>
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
      <h1 className="text-3xl font-bold mb-6">Checkout</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* LEFT - FORM */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white shadow-lg p-6 rounded-xl">
            <h2 className="text-xl font-semibold mb-4">Billing Details</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                name="name"
                onChange={handleChange}
                value={form.name}
                placeholder="Full Name*"
                className="p-3 border rounded-lg w-full"
              />
              <input
                name="phone"
                onChange={handleChange}
                value={form.phone}
                placeholder="Phone Number*"
                className="p-3 border rounded-lg w-full"
              />
              <input
                name="email"
                onChange={handleChange}
                value={form.email}
                placeholder="Email (optional)"
                className="p-3 border rounded-lg w-full"
              />

              <input
                name="city"
                onChange={handleChange}
                value={form.city}
                placeholder="City*"
                className="p-3 border rounded-lg w-full"
              />

              <input
                name="pincode"
                onChange={handleChange}
                value={form.pincode}
                placeholder="Pincode*"
                className="p-3 border rounded-lg w-full"
              />

              <input
                name="state"
                onChange={handleChange}
                value={form.state}
                placeholder="State*"
                className="p-3 border rounded-lg w-full"
              />
            </div>

            <textarea
              name="address"
              onChange={(e) =>
                setForm((prev) => ({ ...prev, address: e.target.value }))
              }
              value={form.address}
              placeholder="Full Address*"
              className="p-3 border rounded-lg w-full mt-4 h-28"
            />
          </div>

          {/* PAYMENT METHOD */}
          <div className="bg-white shadow-lg p-6 rounded-xl">
            <h2 className="text-xl font-semibold mb-4">Payment Method</h2>

            <div className="space-y-3">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="payment"
                  value="cod"
                  checked={form.payment === "cod"}
                  onChange={handleChange}
                />
                <span>Cash on Delivery (COD)</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer opacity-60">
                <input
                  type="radio"
                  name="payment"
                  value="online"
                  onChange={handleChange}
                  disabled
                />
                <span>Online Payment (Coming Soon)</span>
              </label>
            </div>
          </div>
        </div>

        {/* RIGHT - SUMMARY */}
        <div className="bg-white shadow-lg p-6 rounded-xl h-fit sticky top-20">
          <h2 className="text-xl font-semibold mb-4">Order Summary</h2>

          <div className="space-y-4">
            {cart.map((item) => (
              <div key={item.product._id} className="flex justify-between">
                <span className="text-gray-700">{item.product.name} × {item.quantity}</span>
                <span className="font-semibold text-gray-900">
                  ₹{item.product.price * item.quantity}
                </span>
              </div>
            ))}
          </div>

          <div className="border-t mt-4 pt-4">
            <div className="flex justify-between text-gray-700">
              <span>Subtotal</span>
              <span>₹{subtotal.toFixed(2)}</span>
            </div>

            <div className="flex justify-between text-gray-700 mt-2">
              <span>Shipping</span>
              <span className="text-green-600 font-medium">FREE</span>
            </div>

            <div className="flex justify-between text-xl font-bold mt-4">
              <span>Total</span>
              <span>₹{subtotal.toFixed(2)}</span>
            </div>
          </div>

          <button
            onClick={placeOrder}
            className="w-full mt-6 bg-red-600 text-white py-3 rounded-lg shadow hover:bg-red-700 transition"
          >
            Place Order
          </button>

          <Link
            to="/cart"
            className="block text-center mt-4 text-sm text-red-600 hover:underline"
          >
            Back to Cart
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
