import { FcGoogle } from "react-icons/fc";
import OTPModal from "../../components/OTPModal";
import { useState } from "react";
import axiosInstance from "../../api/axiosInstance";
import axios from "axios";
import { useAuthStore } from "../../store/useAuthStore";
import toast from "react-hot-toast";

const RegisterPage = () => {
  const envelopeBg = "/Best-Sellers/envelope3.jpg";

  const { setUser } = useAuthStore();

  const [otpOpen, setOtpOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");

  // -------------------------------
  // REGISTER USER
  // -------------------------------
  const handleRegister = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!email || !password || !name) {
      toast.error("Please fill all fields");
      return;
    }

    try {
      const res = await axiosInstance.post("/auth/register", {
        name,
        email,
        password,
      });

      if (res.data.success) {
        toast.success("OTP sent to your email!");
        setOtpOpen(true);
      }
    } catch (err) {
      if (axios.isAxiosError(err)) {
        toast.error(err.response?.data?.message || "Registration failed");
      } else {
        toast.error("Unexpected error occurred");
      }
    }
  };

  // -------------------------------
  // VERIFY OTP → AUTO LOGIN
  // -------------------------------
  const handleOtpVerify = async (pin: string) => {
    try {
      const res = await axiosInstance.post(
        "/auth/verify-email",
        { email, pin },
        { withCredentials: true }
      );

      if (res.data.success && res.data.user) {
        setUser({
          name: res.data.user.name,
          email: res.data.user.email,
          _id: res.data.user._id,
          avatar: res.data.user.avatar,
        });

        toast.success("Account verified. Logged in successfully!");
        window.location.href = "/";
      }
    } catch (err) {
      if (axios.isAxiosError(err)) {
        toast.error(err.response?.data?.message || "Invalid PIN");
      } else {
        toast.error("Unexpected error");
      }
    }

    setOtpOpen(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-red-50 to-pink-100">
      <div className="w-full max-w-5xl bg-white shadow-2xl rounded-2xl overflow-hidden flex flex-col md:flex-row">
        {/* LEFT FORM */}
        <div className="w-full md:w-1/2 p-10">
          <h2 className="text-4xl font-bold text-gray-900">Create an account</h2>
          <p className="text-gray-600 mt-2 mb-6">
            Join and start your personalized shopping experience
          </p>

          <button className="w-full flex items-center justify-center gap-3 border py-3 rounded-lg hover:bg-red-50 transition font-medium">
            <FcGoogle size={22} />
            <span className="text-gray-700">Sign up with Google</span>
          </button>

          <div className="flex items-center gap-4 my-6">
            <div className="flex-1 h-px bg-gray-300"></div>
            <span className="text-gray-500 text-sm">Or</span>
            <div className="flex-1 h-px bg-gray-300"></div>
          </div>

          <form className="space-y-5" onSubmit={handleRegister}>
            {/* Name */}
            <div>
              <label className="text-sm font-medium text-gray-700">Name*</label>
              <input
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full mt-1 px-4 py-2 bg-white border rounded-lg outline-none focus:ring-2 focus:ring-red-500"
              />
            </div>

            {/* Email */}
            <div>
              <label className="text-sm font-medium text-gray-700">Email*</label>
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full mt-1 px-4 py-2 bg-white border rounded-lg outline-none focus:ring-2 focus:ring-red-500"
              />
            </div>

            {/* Password */}
            <div>
              <label className="text-sm font-medium text-gray-700">Password*</label>
              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full mt-1 px-4 py-2 bg-white border rounded-lg outline-none focus:ring-2 focus:ring-red-500"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-red-600 text-white py-2.5 rounded-lg shadow-md hover:bg-red-700 transition"
            >
              Sign Up
            </button>
          </form>

          <p className="mt-4 text-sm text-gray-600 text-center">
            Already have an account?{" "}
            <a href="/login" className="text-red-600 font-semibold hover:underline">
              Log in
            </a>
          </p>
        </div>

        {/* RIGHT IMAGE */}
        <div
          className="hidden md:flex w-1/2 items-end justify-start p-10 bg-cover bg-center relative"
          style={{ backgroundImage: `url(${envelopeBg})` }}
        >
          <div className="absolute inset-0 bg-black/30"></div>
          <h2 className="relative text-4xl font-semibold text-white drop-shadow-xl max-w-xs leading-tight">
            Crafting a Beautiful Shopping Journey for You
          </h2>
        </div>
      </div>

      <OTPModal
        open={otpOpen}
        email={email}
        onClose={() => setOtpOpen(false)}
        onVerify={handleOtpVerify}
      />
    </div>
  );
};

export default RegisterPage;
