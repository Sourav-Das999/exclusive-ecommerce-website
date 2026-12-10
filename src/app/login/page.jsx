"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    contact: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [statusMessage, setStatusMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError("");
    if (statusMessage) setStatusMessage("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.contact.trim() || !formData.password.trim()) {
      setError("Please enter your email/phone and password.");
      return;
    }

    const userData = {
      name: formData.contact.includes("@")
        ? formData.contact.split("@")[0]
        : "Exclusive User",
      contact: formData.contact.trim(),
    };

    localStorage.setItem("exclusive_is_logged_in", "true");
    localStorage.setItem("exclusive_user", JSON.stringify(userData));
    window.dispatchEvent(new Event("auth-change"));

    setError("");
    setStatusMessage("Logged in successfully! Redirecting...");
    setTimeout(() => {
      router.push("/");
    }, 800);
  };

  const handleForgotPassword = () => {
    setError("");
    if (!formData.contact.trim()) {
      setStatusMessage(
        "Enter your email or phone number above to reset password.",
      );
      return;
    }
    setStatusMessage(
      `Password reset instructions sent to ${formData.contact.trim()}.`,
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 pt-10 pb-20">
      <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
        {/* Left Visual Banner */}
        <div className="w-full lg:w-[54%] bg-[#CBE4E8] rounded overflow-hidden flex items-center justify-center min-h-[340px] sm:min-h-[520px] group">
          <img
            src="/images/banners/signup-cart.png"
            alt="Log in to Exclusive"
            className="w-full h-full max-h-[540px] object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
        </div>

        {/* Right Form Card */}
        <div className="w-full lg:w-[46%] max-w-md mx-auto lg:mx-0">
          <div className="mb-8">
            <h1 className="text-3xl sm:text-4xl font-medium tracking-wide text-black mb-2.5">
              Log in to Exclusive
            </h1>
            <p className="text-sm sm:text-base text-black">
              Enter your details below
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-7">
            <div>
              <input
                type="text"
                name="contact"
                placeholder="Email or Phone Number"
                value={formData.contact}
                onChange={handleChange}
                className="w-full border-b border-gray-300 focus:border-black py-2.5 text-sm sm:text-base text-black placeholder:text-gray-400 outline-none bg-transparent transition-colors duration-200"
              />
            </div>

            <div>
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                className="w-full border-b border-gray-300 focus:border-black py-2.5 text-sm sm:text-base text-black placeholder:text-gray-400 outline-none bg-transparent transition-colors duration-200"
              />
            </div>

            {error && (
              <p className="text-sm text-[#DB4444] font-medium">{error}</p>
            )}

            {statusMessage && (
              <p className="text-sm text-emerald-600 font-medium">
                {statusMessage}
              </p>
            )}

            <div className="flex items-center justify-between gap-4 pt-2">
              <button
                type="submit"
                className="bg-[#DB4444] text-white px-10 py-3.5 rounded text-base font-medium hover:bg-[#c53939] hover:-translate-y-0.5 hover:shadow-md active:scale-[0.99] transition-all duration-200 cursor-pointer"
              >
                Log In
              </button>

              <button
                type="button"
                onClick={handleForgotPassword}
                className="text-sm sm:text-base text-[#DB4444] font-normal hover:underline hover:text-[#c53939] transition-colors duration-200 cursor-pointer"
              >
                Forget Password?
              </button>
            </div>
          </form>

          <p className="mt-7 text-sm sm:text-base text-gray-600">
            New to Exclusive?{" "}
            <Link
              href="/signup"
              className="text-black font-medium underline underline-offset-4 hover:text-[#DB4444] transition-colors duration-200 ml-1"
            >
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
