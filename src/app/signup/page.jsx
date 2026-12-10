"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function SignUpPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    contact: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [statusMessage, setStatusMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (
      !formData.name.trim() ||
      !formData.contact.trim() ||
      !formData.password.trim()
    ) {
      setError("Please fill in all fields.");
      return;
    }
    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    const userData = {
      name: formData.name.trim(),
      contact: formData.contact.trim(),
    };

    localStorage.setItem("exclusive_is_logged_in", "true");
    localStorage.setItem("exclusive_user", JSON.stringify(userData));
    window.dispatchEvent(new Event("auth-change"));

    setError("");
    setStatusMessage("Account created successfully! Redirecting...");
    setTimeout(() => {
      router.push("/");
    }, 800);
  };

  const handleGoogleSignUp = () => {
    const userData = {
      name: "Google User",
      contact: "google.user@example.com",
    };

    localStorage.setItem("exclusive_is_logged_in", "true");
    localStorage.setItem("exclusive_user", JSON.stringify(userData));
    window.dispatchEvent(new Event("auth-change"));

    setError("");
    setStatusMessage("Continuing with Google...");
    setTimeout(() => {
      router.push("/");
    }, 800);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 pt-10 pb-20">
      <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
        {/* Left Visual Banner */}
        <div className="w-full lg:w-[54%] bg-[#CBE4E8] rounded overflow-hidden flex items-center justify-center min-h-[340px] sm:min-h-[520px] group">
          <img
            src="/images/banners/signup-cart.png"
            alt="Create an account"
            className="w-full h-full max-h-[540px] object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
        </div>

        {/* Right Form Card */}
        <div className="w-full lg:w-[46%] max-w-md mx-auto lg:mx-0">
          <div className="mb-8">
            <h1 className="text-3xl sm:text-4xl font-medium tracking-wide text-black mb-2.5">
              Create an account
            </h1>
            <p className="text-sm sm:text-base text-black">
              Enter your details below
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-7">
            <div>
              <input
                type="text"
                name="name"
                placeholder="Name"
                value={formData.name}
                onChange={handleChange}
                className="w-full border-b border-gray-300 focus:border-black py-2.5 text-sm sm:text-base text-black placeholder:text-gray-400 outline-none bg-transparent transition-colors duration-200"
              />
            </div>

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

            <div className="space-y-4 pt-2">
              <button
                type="submit"
                className="w-full bg-[#DB4444] text-white py-3.5 rounded text-base font-medium hover:bg-[#c53939] hover:-translate-y-0.5 hover:shadow-md active:scale-[0.99] transition-all duration-200 cursor-pointer"
              >
                Create Account
              </button>

              <button
                type="button"
                onClick={handleGoogleSignUp}
                className="w-full border border-gray-400 text-black py-3.5 rounded text-base font-normal flex items-center justify-center gap-3 hover:bg-[#F5F5F5] hover:border-black hover:-translate-y-0.5 active:scale-[0.99] transition-all duration-200 cursor-pointer"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="#4285F4"
                    d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.88c2.27-2.09 3.54-5.17 3.54-8.82z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.26v3.09C3.23 21.3 7.31 24 12 24z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.28 14.29c-.24-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.26C.46 8.21 0 10.05 0 12s.46 3.79 1.26 5.38l4.02-3.09z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.23 2.7 1.26 6.62l4.02 3.09c.95-2.85 3.6-4.96 6.72-4.96z"
                  />
                </svg>
                <span>Sign up with Google</span>
              </button>
            </div>
          </form>

          <p className="mt-7 text-center text-sm sm:text-base text-gray-600">
            Already have account?{" "}
            <Link
              href="/login"
              className="text-black font-medium underline underline-offset-4 hover:text-[#DB4444] transition-colors duration-200 ml-1"
            >
              Log in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
