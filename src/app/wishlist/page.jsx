"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Trash2, ShoppingCart, Eye, Star } from "lucide-react";

const WISHLIST_STORAGE_KEY = "exclusive_wishlist";
const CART_STORAGE_KEY = "exclusive_cart";

const defaultWishlistItems = [
  {
    id: 6,
    title: "Gucci duffle bag",
    price: 960,
    oldPrice: 1160,
    discount: 35,
    image: "/images/products/bag.png",
  },
  {
    id: 7,
    title: "RGB liquid CPU Cooler",
    price: 1960,
    image: "/images/products/cooler.png",
  },
  {
    id: 15,
    title: "GP11 Shooter USB Gamepad",
    price: 550,
    image: "/images/products/gp11-gamepad.png",
  },
  {
    id: 16,
    title: "Quilted Satin Jacket",
    price: 750,
    image: "/images/products/jacket.png",
  },
];

const justForYouItems = [
  {
    id: 11,
    title: "ASUS FHD Gaming Laptop",
    price: 960,
    oldPrice: 1160,
    discount: 35,
    rating: 5,
    reviews: 65,
    image: "/images/products/laptop.png",
  },
  {
    id: 3,
    title: "IPS LCD Gaming Monitor",
    price: 1160,
    rating: 5,
    reviews: 65,
    image: "/images/products/monitor.png",
  },
  {
    id: 1,
    title: "HAVIT HV-G92 Gamepad",
    price: 560,
    badge: "NEW",
    rating: 5,
    reviews: 65,
    image: "/images/products/gamepad.png",
  },
  {
    id: 2,
    title: "AK-900 Wired Keyboard",
    price: 200,
    rating: 5,
    reviews: 65,
    image: "/images/products/keyboard.png",
  },
];

export default function WishlistPage() {
  const [wishlist, setWishlist] = useState([]);
  const [notice, setNotice] = useState("");

  const showToast = (msg) => {
    setNotice(msg);
    setTimeout(() => {
      setNotice((prev) => (prev === msg ? "" : prev));
    }, 2200);
  };

  const loadWishlist = () => {
    try {
      const raw = localStorage.getItem(WISHLIST_STORAGE_KEY);
      if (raw === null) {
        localStorage.setItem(
          WISHLIST_STORAGE_KEY,
          JSON.stringify(defaultWishlistItems)
        );
        setWishlist(defaultWishlistItems);
        return;
      }
      const parsed = JSON.parse(raw);
      setWishlist(Array.isArray(parsed) ? parsed : []);
    } catch (err) {
      console.error("Failed to load wishlist:", err);
      setWishlist(defaultWishlistItems);
    }
  };

  useEffect(() => {
    loadWishlist();
    window.addEventListener("wishlist-change", loadWishlist);
    window.addEventListener("storage", loadWishlist);
    return () => {
      window.removeEventListener("wishlist-change", loadWishlist);
      window.removeEventListener("storage", loadWishlist);
    };
  }, []);

  const saveWishlist = (nextItems) => {
    setWishlist(nextItems);
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(nextItems));
      window.dispatchEvent(new Event("wishlist-change"));
    } catch (err) {
      console.error("Failed to save wishlist:", err);
    }
  };

  const addToCartStorage = (product) => {
    try {
      const existing = JSON.parse(localStorage.getItem(CART_STORAGE_KEY) || "[]");
      const list = Array.isArray(existing) ? existing : [];
      const idx = list.findIndex((item) => item.id === product.id);
      if (idx > -1) {
        list[idx].qty = Number(list[idx].qty || 1) + 1;
      } else {
        list.push({
          id: product.id,
          title: product.title,
          price: Number(product.price),
          image: product.image,
          qty: 1,
        });
      }
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(list));
      window.dispatchEvent(new Event("cart-change"));
    } catch (err) {
      console.error("Failed to update cart:", err);
    }
  };

  const handleRemoveItem = (id) => {
    const filtered = wishlist.filter((item) => item.id !== id);
    saveWishlist(filtered);
    showToast("Removed from wishlist.");
  };

  const handleAddToCart = (product) => {
    addToCartStorage(product);
    showToast(`Added "${product.title}" to cart.`);
  };

  const handleMoveAllToBag = () => {
    if (wishlist.length === 0) return;
    wishlist.forEach((item) => addToCartStorage(item));
    saveWishlist([]);
    showToast("Moved all wishlist items to bag.");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 pt-12 pb-24">
      {notice && (
        <div className="mb-6 rounded bg-[#F5F5F5] border-l-4 border-[#DB4444] px-4 py-3 text-sm font-medium text-black">
          {notice}
        </div>
      )}

      {/* Top Wishlist Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
        <h1 className="text-xl sm:text-2xl font-normal text-black">
          Wishlist ({wishlist.length})
        </h1>

        <button
          type="button"
          onClick={handleMoveAllToBag}
          disabled={wishlist.length === 0}
          className="border border-gray-400 text-black px-8 py-3.5 rounded text-sm sm:text-base font-medium hover:bg-black hover:text-white hover:border-black hover:-translate-y-0.5 active:scale-95 transition-all duration-200 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Move All To Bag
        </button>
      </div>

      {/* Wishlist Grid */}
      {wishlist.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7 mb-20">
          {wishlist.map((item) => (
            <div
              key={item.id}
              className="group transition-all duration-300 ease-out hover:-translate-y-1.5"
            >
              {/* Image Box */}
              <div className="relative bg-[#F5F5F5] h-64 rounded flex items-center justify-center p-6 overflow-hidden transition-shadow duration-300 group-hover:shadow-md">
                {item.discount && (
                  <span className="absolute top-3 left-3 bg-[#DB4444] text-white text-xs px-3 py-1 rounded z-10 transition-transform duration-300 group-hover:scale-105">
                    -{item.discount}%
                  </span>
                )}

                {/* Top Right Delete Icon */}
                <div className="absolute top-3 right-3 flex flex-col gap-2 z-10">
                  <button
                    type="button"
                    onClick={() => handleRemoveItem(item.id)}
                    aria-label={`Remove ${item.title} from wishlist`}
                    className="bg-white p-1.5 rounded-full shadow-sm transition-all duration-200 hover:bg-[#DB4444] hover:text-white hover:scale-110 active:scale-95 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4 pointer-events-none" />
                  </button>
                </div>

                <img
                  src={item.image}
                  alt={item.title}
                  className="max-h-40 object-contain transition-transform duration-500 ease-out group-hover:scale-110"
                />

                {/* Add To Cart Hover Button */}
                <button
                  type="button"
                  onClick={() => handleAddToCart(item)}
                  className="absolute bottom-0 left-0 w-full bg-black text-white text-sm py-2.5 translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 ease-out hover:bg-[#1f1f1f] flex items-center justify-center gap-2 cursor-pointer"
                >
                  <ShoppingCart className="w-4 h-4 pointer-events-none" />
                  <span>Add To Cart</span>
                </button>
              </div>

              {/* Product Info */}
              <div className="mt-3 space-y-1.5">
                <Link
                  href={`/products/${item.id}`}
                  className="font-medium text-base text-black transition-colors duration-200 group-hover:text-[#DB4444] block truncate"
                >
                  {item.title}
                </Link>
                <div className="flex items-center gap-3 text-sm font-medium">
                  <span className="text-[#DB4444]">${item.price}</span>
                  {item.oldPrice && (
                    <span className="text-gray-400 line-through">
                      ${item.oldPrice}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-[#F5F5F5] rounded py-14 px-6 text-center mb-20">
          <p className="text-base text-gray-600 mb-4">
            Your wishlist is currently empty.
          </p>
          <Link
            href="/products"
            className="inline-block bg-[#DB4444] text-white px-8 py-3 rounded text-sm font-medium hover:bg-[#c53939] hover:-translate-y-0.5 active:scale-95 transition-all duration-200"
          >
            Explore Products
          </Link>
        </div>
      )}

      {/* Just For You Section */}
      <section>
        <div className="flex items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-3.5">
            <span className="w-5 h-9 bg-[#DB4444] rounded-sm" />
            <h2 className="text-lg sm:text-xl font-normal text-black">
              Just For You
            </h2>
          </div>

          <Link
            href="/products"
            className="border border-gray-400 text-black px-8 py-3 rounded text-sm sm:text-base font-medium hover:bg-black hover:text-white hover:border-black hover:-translate-y-0.5 active:scale-95 transition-all duration-200"
          >
            See All
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
          {justForYouItems.map((item) => (
            <div
              key={item.id}
              className="group transition-all duration-300 ease-out hover:-translate-y-1.5"
            >
              {/* Image Box */}
              <div className="relative bg-[#F5F5F5] h-64 rounded flex items-center justify-center p-6 overflow-hidden transition-shadow duration-300 group-hover:shadow-md">
                {item.discount && (
                  <span className="absolute top-3 left-3 bg-[#DB4444] text-white text-xs px-3 py-1 rounded z-10 transition-transform duration-300 group-hover:scale-105">
                    -{item.discount}%
                  </span>
                )}
                {item.badge && (
                  <span className="absolute top-3 left-3 bg-[#00FF66] text-black text-xs px-3 py-1 rounded z-10 transition-transform duration-300 group-hover:scale-105">
                    {item.badge}
                  </span>
                )}

                {/* Top Right Eye Icon */}
                <div className="absolute top-3 right-3 flex flex-col gap-2 z-10">
                  <Link
                    href={`/products/${item.id}`}
                    aria-label={`View ${item.title}`}
                    className="bg-white p-1.5 rounded-full shadow-sm transition-all duration-200 hover:bg-[#DB4444] hover:text-white hover:scale-110 active:scale-95"
                  >
                    <Eye className="w-4 h-4" />
                  </Link>
                </div>

                <img
                  src={item.image}
                  alt={item.title}
                  className="max-h-40 object-contain transition-transform duration-500 ease-out group-hover:scale-110"
                />

                {/* Add To Cart Hover Button */}
                <button
                  type="button"
                  onClick={() => handleAddToCart(item)}
                  className="absolute bottom-0 left-0 w-full bg-black text-white text-sm py-2.5 translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 ease-out hover:bg-[#1f1f1f] flex items-center justify-center gap-2 cursor-pointer"
                >
                  <ShoppingCart className="w-4 h-4 pointer-events-none" />
                  <span>Add To Cart</span>
                </button>
              </div>

              {/* Product Info */}
              <div className="mt-3 space-y-1.5">
                <Link
                  href={`/products/${item.id}`}
                  className="font-medium text-base text-black transition-colors duration-200 group-hover:text-[#DB4444] block truncate"
                >
                  {item.title}
                </Link>
                <div className="flex items-center gap-3 text-sm font-medium">
                  <span className="text-[#DB4444]">${item.price}</span>
                  {item.oldPrice && (
                    <span className="text-gray-400 line-through">
                      ${item.oldPrice}
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 transition-transform duration-200 group-hover:scale-105 ${
                        i < item.rating
                          ? "fill-[#FFAD33] text-[#FFAD33]"
                          : "text-gray-300"
                      }`}
                    />
                  ))}
                  <span className="text-xs text-gray-500 ml-1">
                    ({item.reviews})
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}