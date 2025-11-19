import { useState } from "react";
import { FcGoogle } from "react-icons/fc";
import axios from "axios";
import axiosInstance from "../../api/axiosInstance";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../../store/useAuthStore";
import toast from "react-hot-toast";

const LoginPage = () => {
  const envelopeBg = "/Best-Sellers/envelope2.jpg";
  const navigate = useNavigate();
  const { setUser } = useAuthStore();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  // ---------------------------------------------------------
  // HANDLE LOGIN
  // ---------------------------------------------------------
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !password) {
      toast.error("Please fill all fields");
      return;
    }

    setLoading(true);

    try {
      const res = await axiosInstance.post("/auth/login", {
        email,
        password,
      });

      if (res.data.success) {
        setUser(res.data.user);

        toast.success("Login successful!");
        navigate("/");
      }
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        toast.error(err.response?.data?.message || "Invalid email or password");
      } else {
        toast.error("Unexpected error occurred");
      }
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-red-50 to-pink-100">
      <div className="w-full max-w-5xl bg-white shadow-2xl rounded-2xl overflow-hidden flex flex-col md:flex-row">

        {/* LEFT FORM */}
        <div className="w-full md:w-1/2 p-10">
          <h2 className="text-4xl font-bold text-gray-900">Welcome Back</h2>
          <p className="text-gray-600 mt-2 mb-6">
            Login to continue your shopping journey
          </p>

          {/* Google Login */}
          <button
            type="button"
            className="w-full flex items-center justify-center gap-3 border py-3 rounded-lg hover:bg-red-50 transition font-medium"
          >
            <FcGoogle size={22} />
            <span className="text-gray-700">Login with Google</span>
          </button>

          <div className="flex items-center gap-4 my-6">
            <div className="flex-1 h-px bg-gray-300" />
            <span className="text-gray-500 text-sm">Or</span>
            <div className="flex-1 h-px bg-gray-300" />
          </div>

          {/* FORM */}
          <form className="space-y-5" onSubmit={handleLogin}>
            <div>
              <label className="text-sm font-medium text-gray-700">Email*</label>
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full mt-1 px-4 py-2 bg-white border rounded-lg 
                outline-none focus:ring-2 focus:ring-red-500"
              />
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700">Password*</label>
              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full mt-1 px-4 py-2 bg-white border rounded-lg 
                outline-none focus:ring-2 focus:ring-red-500"
              />
            </div>

            <div className="text-right">
              <button
                type="button"
                onClick={() => navigate("/forgot-password")}
                className="text-sm text-red-600 hover:underline"
              >
                Forgot Password?
              </button>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-red-600 text-white py-2.5 rounded-lg shadow-md hover:bg-red-700 transition disabled:opacity-70"
            >
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>

          <p className="mt-4 text-sm text-gray-600 text-center">
            Don’t have an account?{" "}
            <a href="/register" className="text-red-600 font-semibold hover:underline">
              Sign up
            </a>
          </p>
        </div>

        {/* RIGHT IMAGE */}
        <div
          className="hidden md:flex w-1/2 items-end justify-start p-10 bg-cover bg-center relative"
          style={{ backgroundImage: `url(${envelopeBg})` }}
        >
          <div className="absolute inset-0 bg-black/30" />
          <h2 className="relative text-4xl font-semibold text-white drop-shadow-xl max-w-xs leading-tight">
            Effortless Shopping Experience, Tailored for You
          </h2>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
