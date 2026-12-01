import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_BASE_URL}/login/`,
        formData
      );

      if (response.data.token) {
        localStorage.setItem("token", response.data.token);
        localStorage.setItem(
          "is_superuser",
          response.data.is_superuser.toString()
        );

        if (response.data.is_superuser) {
          navigate("/admin/dashboard/");
        } else {
          navigate("/");
        }
      } else {
        setError(response.data.message || "Invalid credentials");
      }
    } catch (error) {
      setError(
        error.response?.data?.message ||
          error.response?.data?.detail ||
          "Login failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-80px)] bg-[#F8F1E7] flex items-center justify-center px-4 py-12 relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-[#E97824]/10 rounded-full"></div>

      <div className="absolute -bottom-40 -right-32 w-[500px] h-[500px] bg-[#20845E]/10 rounded-full"></div>

      {/* Login Card */}
      <div className="relative z-10 w-full max-w-md bg-white border border-[#E6D5C5] rounded-3xl shadow-xl p-7 md:p-9">
        {/* Logo */}
        <div className="flex justify-center mb-4">
          <div className="w-24 h-24 flex items-center justify-center">
           LOGO
          </div>
        </div>

        {/* Heading */}
        <div className="text-center mb-8">
          <p className="text-[#20845E] text-xs font-semibold uppercase tracking-widest mb-2">
            Coffee House
          </p>

          <h1 className="text-3xl font-bold text-[#3B120D]">
            Welcome Back
          </h1>

          <p className="text-[#765C50] text-sm mt-2">
            Sign in to continue to your account.
          </p>
        </div>

        {/* Error */}
        {error && (
          <div className="mb-5 px-4 py-3 bg-red-50 border border-red-200 text-red-600 text-sm rounded-xl">
            {error}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Username */}
          <div>
            <label className="block text-sm font-semibold text-[#3B120D] mb-2">
              Username
            </label>

            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              placeholder="Enter your username"
              required
              className="w-full px-4 py-3.5 bg-[#FFFCF8] border border-[#E6D5C5] rounded-xl text-[#3B120D] placeholder:text-[#A99488] outline-none focus:ring-2 focus:ring-[#E97824]/30 focus:border-[#E97824] transition"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-semibold text-[#3B120D] mb-2">
              Password
            </label>

            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              required
              className="w-full px-4 py-3.5 bg-[#FFFCF8] border border-[#E6D5C5] rounded-xl text-[#3B120D] placeholder:text-[#A99488] outline-none focus:ring-2 focus:ring-[#E97824]/30 focus:border-[#E97824] transition"
            />
          </div>

          {/* Login Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#E97824] hover:bg-[#D66718] disabled:opacity-60 text-white font-semibold py-3.5 rounded-xl transition-all duration-300 cursor-pointer disabled:cursor-not-allowed hover:shadow-lg"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-3">
                <span className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin"></span>
                Logging in...
              </span>
            ) : (
              "Login"
            )}
          </button>
        </form>

        {/* Register */}
        <div className="text-center mt-7 pt-6 border-t border-[#F0E4D8]">
          <p className="text-sm text-[#765C50]">
            Don't have an account?{" "}
            <Link
              to="/register"
              className="text-[#20845E] hover:text-[#176B4C] font-semibold"
            >
              Create Account
            </Link>
          </p>
        </div>

        {/* Home Link */}
        <div className="text-center mt-4">
          <Link
            to="/"
            className="text-sm text-[#765C50] hover:text-[#E97824] transition"
          >
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;