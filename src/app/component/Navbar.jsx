"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Search,
  Heart,
  ShoppingCart,
  User,
  Package,
  XCircle,
  Star,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { allProducts } from "../../data/products";

const CART_STORAGE_KEY = "exclusive_cart";
const WISHLIST_STORAGE_KEY = "exclusive_wishlist";

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const searchBoxRef = useRef(null);
  const mobileSearchBoxRef = useRef(null);
  const accountMenuRef = useRef(null);
  const mobileNavRef = useRef(null);

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [wishlistCount, setWishlistCount] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const syncCartCount = () => {
    try {
      const raw = JSON.parse(localStorage.getItem(CART_STORAGE_KEY) || "[]");
      const list = Array.isArray(raw) ? raw : [];
      const totalQty = list.reduce(
        (sum, item) => sum + Number(item.qty || 1),
        0,
      );
      setCartCount(totalQty);
    } catch (err) {
      console.error("Failed to read cart count:", err);
      setCartCount(0);
    }
  };

  const syncWishlistCount = () => {
    try {
      const raw = JSON.parse(
        localStorage.getItem(WISHLIST_STORAGE_KEY) || "[]",
      );
      const list = Array.isArray(raw) ? raw : [];
      setWishlistCount(list.length);
    } catch (err) {
      console.error("Failed to read wishlist count:", err);
      setWishlistCount(0);
    }
  };

  useEffect(() => {
    const syncAuthState = () => {
      try {
        const loggedIn =
          localStorage.getItem("exclusive_is_logged_in") === "true";
        setIsLoggedIn(loggedIn);
      } catch (err) {
        console.error("Failed to read login status:", err);
      }
    };

    const handleStorageChange = (e) => {
      if (!e || !e.key) {
        syncAuthState();
        syncCartCount();
        syncWishlistCount();
        return;
      }
      if (
        e.key === "exclusive_is_logged_in" ||
        e.key === "exclusive_user"
      ) {
        syncAuthState();
      }
      if (e.key === CART_STORAGE_KEY) {
        syncCartCount();
      }
      if (e.key === WISHLIST_STORAGE_KEY) {
        syncWishlistCount();
      }
    };

    syncAuthState();
    syncCartCount();
    syncWishlistCount();

    window.addEventListener("auth-change", syncAuthState);
    window.addEventListener("cart-change", syncCartCount);
    window.addEventListener("wishlist-change", syncWishlistCount);
    window.addEventListener("storage", handleStorageChange);

    return () => {
      window.removeEventListener("auth-change", syncAuthState);
      window.removeEventListener("cart-change", syncCartCount);
      window.removeEventListener("wishlist-change", syncWishlistCount);
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  useEffect(() => {
    document.cookie = "googtrans=/en/en; path=/";

    window.googleTranslateElementInit = () => {
      new window.google.translate.TranslateElement(
        {
          pageLanguage: "en",
          includedLanguages: "en,bn,hi,ar",
          autoDisplay: false,
        },
        "google_translate_element",
      );

      const fixSelectText = setInterval(() => {
        const selectEl = document.querySelector(".goog-te-combo");
        if (selectEl && selectEl.options.length > 0) {
          selectEl.options[0].text = "English";
          clearInterval(fixSelectText);
        }
      }, 300);

      setTimeout(() => clearInterval(fixSelectText), 5000);
    };

    if (!document.getElementById("google-translate-script")) {
      const script = document.createElement("script");
      script.id = "google-translate-script";
      script.src =
        "//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setShowSuggestions(false);
    setIsAccountOpen(false);
    syncCartCount();
    syncWishlistCount();
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      const clickedDesktopSearch =
        searchBoxRef.current && searchBoxRef.current.contains(e.target);
      const clickedMobileSearch =
        mobileSearchBoxRef.current &&
        mobileSearchBoxRef.current.contains(e.target);

      if (!clickedDesktopSearch && !clickedMobileSearch) {
        setShowSuggestions(false);
      }
      if (
        accountMenuRef.current &&
        !accountMenuRef.current.contains(e.target)
      ) {
        setIsAccountOpen(false);
      }
      if (
        mobileNavRef.current &&
        !mobileNavRef.current.contains(e.target)
      ) {
        setIsMobileMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const trimmedQuery = searchQuery.trim().toLowerCase();
  const suggestions = trimmedQuery
    ? allProducts
        .filter(
          (item) =>
            item.title.toLowerCase().includes(trimmedQuery) ||
            item.category.toLowerCase().includes(trimmedQuery),
        )
        .slice(0, 5)
    : [];

  const handleSearch = (e) => {
    e.preventDefault();
    setShowSuggestions(false);
    setIsMobileMenuOpen(false);
    const trimmed = searchQuery.trim();
    if (!trimmed) {
      router.push("/products");
      return;
    }
    router.push(`/products?search=${encodeURIComponent(trimmed)}`);
  };

  const handleSelectSuggestion = (item) => {
    setSearchQuery(item.title);
    setShowSuggestions(false);
    setIsMobileMenuOpen(false);
    router.push(`/products?search=${encodeURIComponent(item.title)}`);
  };

  const handleLogout = () => {
    try {
      localStorage.removeItem("exclusive_is_logged_in");
      localStorage.removeItem("exclusive_user");
      window.dispatchEvent(new Event("auth-change"));
    } catch (err) {
      console.error("Failed to clear login status:", err);
    }
    setIsLoggedIn(false);
    setIsAccountOpen(false);
    setIsMobileMenuOpen(false);
    router.push("/login");
  };

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/contact", label: "Contact" },
    { href: "/about", label: "About" },
    { href: "/signup", label: "Sign Up" },
  ];

  return (
    <header
      ref={mobileNavRef}
      className="relative w-full border-b border-gray-200 bg-white sticky top-0 z-50"
    >
      <div className="bg-black text-white text-xs sm:text-sm py-2.5 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="hidden md:block w-20" />
          <p className="text-center flex-1">
            Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%!{" "}
            <Link
              href="/products"
              className="font-semibold underline ml-2 hover:text-gray-300 transition"
            >
              ShopNow
            </Link>
          </p>

          <div id="google_translate_element" />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 pt-5 pb-4 flex items-center justify-between gap-3">
        {/* Left Logo */}
        <Link
          href="/"
          className="text-2xl font-bold tracking-wider text-black hover:opacity-80 transition shrink-0"
        >
          Exclusive
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-10 text-base text-black">
          {navLinks.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={
                  isActive
                    ? "border-b border-black pb-0.5"
                    : "hover:text-[#DB4444] hover:underline underline-offset-4 transition"
                }
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions + Right Dropdown Button */}
        <div className="flex items-center gap-3.5 sm:gap-5">
          {/* Desktop Search */}
          <div ref={searchBoxRef} className="relative hidden sm:block">
            <form
              onSubmit={handleSearch}
              className="flex items-center bg-[#F5F5F5] px-3.5 py-2 rounded border border-transparent focus-within:border-gray-300 transition"
            >
              <input
                type="text"
                value={searchQuery}
                onFocus={() => setShowSuggestions(true)}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setShowSuggestions(true);
                }}
                placeholder="What are you looking for?"
                className="bg-transparent text-xs outline-none w-52 text-black placeholder:text-gray-500"
              />
              <button
                type="submit"
                aria-label="Search products"
                className="text-black hover:text-[#DB4444] active:scale-95 transition cursor-pointer ml-1.5"
              >
                <Search className="w-4 h-4 pointer-events-none" />
              </button>
            </form>

            {showSuggestions && trimmedQuery && (
              <div className="absolute right-0 mt-2 w-72 bg-white border border-gray-200 rounded-md shadow-lg py-2 z-50">
                {suggestions.length > 0 ? (
                  <>
                    <p className="px-3.5 pb-1.5 text-[11px] font-medium text-gray-400 uppercase tracking-wider">
                      Suggestions
                    </p>
                    <ul className="divide-y divide-gray-100">
                      {suggestions.map((item) => (
                        <li key={item.id}>
                          <button
                            type="button"
                            onClick={() => handleSelectSuggestion(item)}
                            className="w-full px-3.5 py-2 flex items-center gap-3 text-left hover:bg-[#F5F5F5] transition cursor-pointer"
                          >
                            <img
                              src={item.image}
                              alt={item.title}
                              className="w-9 h-9 object-contain bg-[#F5F5F5] rounded p-1 shrink-0"
                            />
                            <div className="min-w-0 flex-1">
                              <p className="text-xs font-medium text-black truncate">
                                {item.title}
                              </p>
                              <p className="text-[11px] text-gray-500">
                                ${item.price} • {item.category}
                              </p>
                            </div>
                          </button>
                        </li>
                      ))}
                    </ul>
                    <button
                      type="button"
                      onClick={handleSearch}
                      className="w-full mt-1 pt-2 px-3.5 border-t border-gray-100 text-left text-xs font-medium text-[#DB4444] hover:underline cursor-pointer"
                    >
                      See all results for &ldquo;{searchQuery.trim()}&rdquo;
                    </button>
                  </>
                ) : (
                  <p className="px-3.5 py-3 text-xs text-gray-500">
                    No matching items for &ldquo;{searchQuery.trim()}&rdquo;.
                  </p>
                )}
              </div>
            )}
          </div>

          <Link
            href="/wishlist"
            aria-label="Wishlist"
            className="relative hover:text-[#DB4444] hover:scale-105 transition"
          >
            <Heart className="w-5 h-5" />
            {wishlistCount > 0 && (
              <span className="-top-2 -right-2.5 absolute min-w-[18px] h-[18px] px-1 rounded-full bg-[#DB4444] text-white text-[10px] font-semibold flex items-center justify-center leading-none">
                {wishlistCount > 99 ? "99+" : wishlistCount}
              </span>
            )}
          </Link>

          <Link
            href="/cart"
            aria-label="Cart"
            className="relative hover:text-[#DB4444] hover:scale-105 transition"
          >
            <ShoppingCart className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="-top-2 -right-2.5 absolute min-w-[18px] h-[18px] px-1 rounded-full bg-[#DB4444] text-white text-[10px] font-semibold flex items-center justify-center leading-none">
                {cartCount > 99 ? "99+" : cartCount}
              </span>
            )}
          </Link>

          {isLoggedIn && (
            <div ref={accountMenuRef} className="relative">
              <button
                type="button"
                onClick={() => setIsAccountOpen((prev) => !prev)}
                aria-label="Account menu"
                className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 cursor-pointer ${
                  isAccountOpen
                    ? "text-white bg-[#DB4444] shadow-sm"
                    : "text-black hover:bg-[#DB4444] hover:scale-105 hover:text-white"
                }`}
              >
                <User className="w-5 h-5 stroke-[1.8] pointer-events-none" />
              </button>

              {isAccountOpen && (
                <div
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(61, 46, 56, 0.94) 0%, rgba(28, 22, 27, 0.96) 100%)",
                  }}
                  className="absolute right-0 mt-3 w-56 rounded-[4px] backdrop-blur-md text-white shadow-2xl py-3 px-2.5 z-50 border border-white/10"
                >
                  <Link
                    href="/account"
                    onClick={() => setIsAccountOpen(false)}
                    className="group flex items-center gap-3.5 px-2.5 py-2.5 rounded text-[14px] text-white/95 hover:bg-white/10 hover:translate-x-0.5 transition-all duration-150"
                  >
                    <User className="w-4 h-4 stroke-[1.7] shrink-0 text-white transition-transform duration-150 group-hover:scale-110" />
                    <span>Manage My Account</span>
                  </Link>

                  <Link
                    href="/orders"
                    onClick={() => setIsAccountOpen(false)}
                    className="group flex items-center gap-3.5 px-2.5 py-2.5 rounded text-[14px] text-white/95 hover:bg-white/10 hover:translate-x-0.5 transition-all duration-150"
                  >
                    <Package className="w-4 h-4 stroke-[1.7] shrink-0 text-white transition-transform duration-150 group-hover:scale-110" />
                    <span>My Order</span>
                  </Link>

                  <Link
                    href="/orders?status=cancelled"
                    onClick={() => setIsAccountOpen(false)}
                    className="group flex items-center gap-3.5 px-2.5 py-2.5 rounded text-[14px] text-white/95 hover:bg-white/10 hover:translate-x-0.5 transition-all duration-150"
                  >
                    <XCircle className="w-4 h-4 stroke-[1.7] shrink-0 text-white transition-transform duration-150 group-hover:scale-110" />
                    <span>My Cancellations</span>
                  </Link>

                  <Link
                    href="/reviews"
                    onClick={() => setIsAccountOpen(false)}
                    className="group flex items-center gap-3.5 px-2.5 py-2.5 rounded text-[14px] text-white/95 hover:bg-white/10 hover:translate-x-0.5 transition-all duration-150"
                  >
                    <Star className="w-4 h-4 stroke-[1.7] shrink-0 text-white transition-transform duration-150 group-hover:scale-110" />
                    <span>My Reviews</span>
                  </Link>

                  <button
                    type="button"
                    onClick={handleLogout}
                    className="group w-full flex items-center gap-3.5 px-2.5 py-2.5 rounded text-[14px] text-white/95 hover:bg-white/10 hover:translate-x-0.5 transition-all duration-150 text-left cursor-pointer"
                  >
                    <LogOut className="w-4 h-4 stroke-[1.7] shrink-0 text-white transition-transform duration-150 group-hover:scale-110" />
                    <span>Logout</span>
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Far-Right Mobile Dropdown Button */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileMenuOpen}
            className="md:hidden w-9 h-9 rounded-[4px] border border-gray-200 bg-[#F5F5F5] flex items-center justify-center text-black hover:border-[#DB4444] hover:text-[#DB4444] active:scale-95 transition cursor-pointer shrink-0"
          >
            {isMobileMenuOpen ? (
              <X className="w-5 h-5 pointer-events-none" />
            ) : (
              <Menu className="w-5 h-5 pointer-events-none" />
            )}
          </button>
        </div>
      </div>

      {/* Right-Positioned Mobile Dropdown Box with Left-Aligned Links */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute right-4 top-full mt-2 w-64 max-w-[calc(100vw-2rem)] rounded-[6px] border border-gray-200 bg-white p-4 shadow-xl z-50 space-y-3.5">
          {/* Mobile Search Bar */}
          <div ref={mobileSearchBoxRef} className="relative sm:hidden">
            <form
              onSubmit={handleSearch}
              className="flex items-center bg-[#F5F5F5] px-3 py-2 rounded border border-transparent focus-within:border-gray-300 transition"
            >
              <input
                type="text"
                value={searchQuery}
                onFocus={() => setShowSuggestions(true)}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setShowSuggestions(true);
                }}
                placeholder="What are you looking for?"
                className="bg-transparent text-xs outline-none w-full text-black placeholder:text-gray-500"
              />
              <button
                type="submit"
                aria-label="Search products"
                className="text-black hover:text-[#DB4444] active:scale-95 transition cursor-pointer ml-1.5"
              >
                <Search className="w-4 h-4 pointer-events-none" />
              </button>
            </form>

            {showSuggestions && trimmedQuery && (
              <div className="mt-2 w-full bg-white border border-gray-200 rounded-md shadow-lg py-2 z-50">
                {suggestions.length > 0 ? (
                  <>
                    <ul className="divide-y divide-gray-100">
                      {suggestions.map((item) => (
                        <li key={item.id}>
                          <button
                            type="button"
                            onClick={() => handleSelectSuggestion(item)}
                            className="w-full px-3 py-2 flex items-center gap-2.5 text-left hover:bg-[#F5F5F5] transition cursor-pointer"
                          >
                            <img
                              src={item.image}
                              alt={item.title}
                              className="w-8 h-8 object-contain bg-[#F5F5F5] rounded p-1 shrink-0"
                            />
                            <div className="min-w-0 flex-1">
                              <p className="text-xs font-medium text-black truncate">
                                {item.title}
                              </p>
                              <p className="text-[11px] text-gray-500">
                                ${item.price}
                              </p>
                            </div>
                          </button>
                        </li>
                      ))}
                    </ul>
                    <button
                      type="button"
                      onClick={handleSearch}
                      className="w-full mt-1 pt-2 px-3 border-t border-gray-100 text-left text-xs font-medium text-[#DB4444] hover:underline cursor-pointer"
                    >
                      See all results
                    </button>
                  </>
                ) : (
                  <p className="px-3 py-2.5 text-xs text-gray-500">
                    No matching items.
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Left-Aligned Mobile Nav Links */}
          <nav className="flex flex-col items-start space-y-1 text-base text-black">
            {navLinks.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`w-full text-left px-3 py-2 rounded-[4px] transition ${
                    isActive
                      ? "bg-[#F5F5F5] text-[#DB4444] font-medium"
                      : "hover:bg-[#F5F5F5] hover:text-[#DB4444]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/products"
              onClick={() => setIsMobileMenuOpen(false)}
              className={`w-full text-left px-3 py-2 rounded-[4px] transition ${
                pathname === "/products"
                  ? "bg-[#F5F5F5] text-[#DB4444] font-medium"
                  : "hover:bg-[#F5F5F5] hover:text-[#DB4444]"
              }`}
            >
              Shop
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}