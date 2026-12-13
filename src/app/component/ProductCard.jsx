"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Heart, Eye, Star } from "lucide-react";

const CART_STORAGE_KEY = "exclusive_cart";
const WISHLIST_STORAGE_KEY = "exclusive_wishlist";

export default function ProductCard({ product }) {
  const [addedNotice, setAddedNotice] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);

  const syncWishlistStatus = () => {
    try {
      const raw = JSON.parse(
        localStorage.getItem(WISHLIST_STORAGE_KEY) || "[]",
      );
      const list = Array.isArray(raw) ? raw : [];
      setIsWishlisted(list.some((item) => item.id === product.id));
    } catch (err) {
      console.error("Failed to check wishlist status:", err);
    }
  };

  useEffect(() => {
    syncWishlistStatus();
    window.addEventListener("wishlist-change", syncWishlistStatus);
    window.addEventListener("storage", syncWishlistStatus);
    return () => {
      window.removeEventListener("wishlist-change", syncWishlistStatus);
      window.removeEventListener("storage", syncWishlistStatus);
    };
  }, [product.id]);

  const handleToggleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();

    try {
      const raw = JSON.parse(
        localStorage.getItem(WISHLIST_STORAGE_KEY) || "[]",
      );
      const list = Array.isArray(raw) ? raw : [];
      const exists = list.some((item) => item.id === product.id);

      const nextList = exists
        ? list.filter((item) => item.id !== product.id)
        : [
            ...list,
            {
              id: product.id,
              title: product.title,
              price: Number(product.price),
              oldPrice: product.oldPrice,
              discount: product.discount,
              image: product.image,
            },
          ];

      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(nextList));
      setIsWishlisted(!exists);
      window.dispatchEvent(new Event("wishlist-change"));
    } catch (err) {
      console.error("Failed to update wishlist:", err);
    }
  };

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();

    try {
      const existing = JSON.parse(
        localStorage.getItem(CART_STORAGE_KEY) || "[]",
      );
      const list = Array.isArray(existing) ? existing : [];
      const index = list.findIndex((item) => item.id === product.id);

      if (index > -1) {
        list[index].qty = Number(list[index].qty || 1) + 1;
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

      setAddedNotice(true);
      setTimeout(() => setAddedNotice(false), 1200);
    } catch (err) {
      console.error("Failed to add product to cart:", err);
    }
  };

  return (
    <div className="group transition-all duration-300 ease-out hover:-translate-y-1.5">
      <div className="relative bg-[#F5F5F5] h-64 rounded flex flex-col items-center justify-center p-6 overflow-hidden transition-shadow duration-300 group-hover:shadow-md">
        {product.discount && (
          <span className="absolute top-3 left-3 bg-[#DB4444] text-white text-xs px-3 py-1 rounded z-10 transition-transform duration-300 group-hover:scale-105 pointer-events-none">
            -{product.discount}%
          </span>
        )}

        <div className="absolute top-3 right-3 flex flex-col gap-2 z-20">
          <button
            type="button"
            onClick={handleToggleWishlist}
            aria-label={
              isWishlisted ? "Remove from wishlist" : "Add to wishlist"
            }
            className={`p-1.5 rounded-full shadow-sm transition-all duration-200 hover:bg-[#DB4444] hover:text-white hover:scale-110 active:scale-95 cursor-pointer ${
              isWishlisted ? "bg-[#DB4444] text-white" : "bg-white text-black"
            }`}
          >
            <Heart
              className={`w-4 h-4 pointer-events-none ${
                isWishlisted ? "fill-white" : ""
              }`}
            />
          </button>
          <Link
            href={`/products/${product.id}`}
            aria-label="View product"
            className="bg-white text-black p-1.5 rounded-full shadow-sm transition-all duration-200 hover:bg-[#DB4444] hover:text-white hover:scale-110 active:scale-95"
          >
            <Eye className="w-4 h-4" />
          </Link>
        </div>

        <Link
          href={`/products/${product.id}`}
          aria-label={product.title}
          className="w-full h-full flex items-center justify-center"
        >
          <img
            src={product.image}
            alt={product.title}
            className="max-h-40 object-contain transition-transform duration-500 ease-out group-hover:scale-110 cursor-pointer"
          />
        </Link>

        <button
          type="button"
          onClick={handleAddToCart}
          className="hidden md:block absolute bottom-0 left-0 w-full bg-black text-white text-sm py-2.5 z-20 translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 ease-out hover:bg-[#DB4444] cursor-pointer"
        >
          {addedNotice ? "Added!" : "Add To Cart"}
        </button>
      </div>

      <div className="mt-3 space-y-1.5">
        <Link
          href={`/products/${product.id}`}
          className="font-medium text-base text-black transition-colors duration-200 group-hover:text-[#DB4444] block truncate"
        >
          {product.title}
        </Link>
        <div className="flex items-center gap-3 text-sm font-medium">
          <span className="text-[#DB4444]">${product.price}</span>
          {product.oldPrice && (
            <span className="text-gray-400 line-through">
              ${product.oldPrice}
            </span>
          )}
        </div>
        <div className="flex items-center gap-1">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`w-4 h-4 transition-transform duration-200 group-hover:scale-105 ${
                i < product.rating
                  ? "fill-[#FFAD33] text-[#FFAD33]"
                  : "text-gray-300"
              }`}
            />
          ))}
          <span className="text-xs text-gray-500 ml-1">
            ({product.reviews})
          </span>
        </div>

        <button
          type="button"
          onClick={handleAddToCart}
          className="md:hidden mt-2 w-full bg-black text-white text-xs font-medium py-2 rounded transition-colors duration-200 hover:bg-[#DB4444] active:scale-[0.99] cursor-pointer"
        >
          {addedNotice ? "Added!" : "Add To Cart"}
        </button>
      </div>
    </div>
  );
}