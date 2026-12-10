"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { Star, Heart, Minus, Plus, Truck, RotateCcw } from "lucide-react";
import ProductCard from "../../component/ProductCard";
import { allProducts } from "../../../data/products";

const CART_STORAGE_KEY = "exclusive_cart";
const WISHLIST_STORAGE_KEY = "exclusive_wishlist";

export default function ProductDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const rawId = params?.id;

  const product =
    allProducts.find((item) => String(item.id) === String(rawId)) ||
    allProducts[0];

  const thumbnails =
    Array.isArray(product.gallery) && product.gallery.length > 0
      ? product.gallery
      : [product.image, product.image, product.image, product.image];

  const [activeImage, setActiveImage] = useState(thumbnails[0]);
  const [selectedColor, setSelectedColor] = useState(
    product.colors?.[0]?.name || "",
  );
  const [selectedSize, setSelectedSize] = useState("M");
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    const nextThumbs =
      Array.isArray(product.gallery) && product.gallery.length > 0
        ? product.gallery
        : [product.image, product.image, product.image, product.image];
    setActiveImage(nextThumbs[0]);
    setSelectedColor(product.colors?.[0]?.name || "");
    setSelectedSize("M");
    setQuantity(1);
    setFeedback("");

    try {
      const raw = JSON.parse(
        localStorage.getItem(WISHLIST_STORAGE_KEY) || "[]",
      );
      const list = Array.isArray(raw) ? raw : [];
      setIsWishlisted(list.some((item) => item.id === product.id));
    } catch (err) {
      console.error("Failed to sync wishlist state:", err);
    }
  }, [product]);

  const addToCart = (redirectToCheckout = false) => {
    try {
      const existing = JSON.parse(
        localStorage.getItem(CART_STORAGE_KEY) || "[]",
      );
      const list = Array.isArray(existing) ? existing : [];
      const index = list.findIndex(
        (item) =>
          item.id === product.id &&
          item.color === selectedColor &&
          item.size === selectedSize,
      );

      if (index > -1) {
        list[index].qty = Number(list[index].qty || 1) + Number(quantity);
      } else {
        list.push({
          id: product.id,
          title: product.title,
          price: Number(product.price),
          image: product.image,
          qty: Number(quantity),
          color: selectedColor,
          size: selectedSize,
        });
      }

      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(list));
      window.dispatchEvent(new Event("cart-change"));

      if (redirectToCheckout) {
        router.push("/checkout");
        return;
      }

      setFeedback(
        `Added ${quantity} × "${product.title}" (${selectedSize}) to cart.`,
      );
    } catch (err) {
      console.error("Failed to add to cart:", err);
    }
  };

  const handleToggleWishlist = () => {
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
      setFeedback(
        !exists
          ? `Saved "${product.title}" to wishlist.`
          : `Removed "${product.title}" from wishlist.`,
      );
    } catch (err) {
      console.error("Failed to toggle wishlist:", err);
    }
  };

  const relatedProducts = allProducts
    .filter((item) => item.id !== product.id)
    .slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto px-4 pt-12 pb-24">
      <nav
        aria-label="Breadcrumb"
        className="text-sm text-gray-500 mb-12 flex flex-wrap items-center gap-2.5"
      >
        <Link
          href="/account"
          className="hover:text-black transition-colors duration-200"
        >
          Account
        </Link>
        <span>/</span>
        <Link
          href={`/products?category=${encodeURIComponent(product.category)}`}
          className="hover:text-black transition-colors duration-200"
        >
          {product.category}
        </Link>
        <span>/</span>
        <span className="text-black font-medium truncate">{product.title}</span>
      </nav>

      {feedback && (
        <div className="mb-8 rounded bg-[#F5F5F5] border-l-4 border-[#DB4444] px-4 py-3 text-sm font-medium text-black">
          {feedback}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start mb-28">
        <div className="lg:col-span-7 flex flex-col-reverse sm:flex-row gap-5 sm:gap-7">
          <div className="flex sm:flex-col gap-4 overflow-x-auto sm:overflow-visible pb-1 sm:pb-0 shrink-0">
            {thumbnails.map((thumb, idx) => {
              const isSelected =
                activeImage === thumb &&
                idx === thumbnails.indexOf(activeImage);
              return (
                <button
                  key={`${thumb}-${idx}`}
                  type="button"
                  onClick={() => setActiveImage(thumb)}
                  aria-label={`Preview ${product.title} view ${idx + 1}`}
                  className={`group w-24 h-24 sm:w-[132px] sm:h-[124px] bg-[#F5F5F5] rounded-[4px] flex items-center justify-center p-4 shrink-0 border transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? "border-black shadow-xs"
                      : "border-transparent hover:border-gray-300"
                  }`}
                >
                  <img
                    src={thumb}
                    alt={`${product.title} thumbnail ${idx + 1}`}
                    className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </button>
              );
            })}
          </div>

          <div className="group flex-1 bg-[#F5F5F5] rounded-[4px] min-h-[340px] sm:min-h-[548px] flex items-center justify-center p-8 sm:p-12 overflow-hidden">
            <img
              src={activeImage}
              alt={product.title}
              className="max-h-[360px] w-auto object-contain transition-transform duration-500 ease-out group-hover:scale-105"
            />
          </div>
        </div>

        <div className="lg:col-span-5 space-y-5">
          <div>
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-wide text-black mb-3">
              {product.title}
            </h1>

            <div className="flex flex-wrap items-center gap-3 text-sm">
              <div className="flex items-center gap-0.5 text-[#FFAD33]">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < product.rating
                        ? "fill-[#FFAD33] text-[#FFAD33]"
                        : "text-gray-300"
                    }`}
                  />
                ))}
              </div>
              <span className="text-gray-500">({product.reviews} Reviews)</span>
              <span className="text-gray-300">|</span>
              <span className="text-[#00FF66] font-normal">
                {product.inStock ? "In Stock" : "Out of Stock"}
              </span>
            </div>
          </div>

          <div className="text-2xl font-normal tracking-wide text-black tabular-nums">
            ${Number(product.price).toFixed(2)}
          </div>

          <p className="text-sm leading-relaxed text-black pb-5 border-b border-gray-300">
            {product.description}
          </p>

          {product.colors && product.colors.length > 0 && (
            <div className="flex items-center gap-5 pt-1">
              <span className="text-base sm:text-lg text-black">Colours:</span>
              <div className="flex items-center gap-2.5">
                {product.colors.map((color) => {
                  const active = selectedColor === color.name;
                  return (
                    <button
                      key={color.name}
                      type="button"
                      onClick={() => setSelectedColor(color.name)}
                      aria-label={`Select color ${color.name}`}
                      className={`w-5 h-5 rounded-full flex items-center justify-center transition-all duration-200 cursor-pointer ${
                        active
                          ? "ring-2 ring-black ring-offset-2"
                          : "hover:scale-110"
                      }`}
                      style={{ backgroundColor: color.hex }}
                    />
                  );
                })}
              </div>
            </div>
          )}

          <div className="flex items-center gap-6 pt-1">
            <span className="text-base sm:text-lg text-black">Size:</span>
            <div className="flex flex-wrap items-center gap-2.5">
              {(product.sizes || ["XS", "S", "M", "L", "XL"]).map((sz) => {
                const isSelected = selectedSize === sz;
                return (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setSelectedSize(sz)}
                    className={`w-8 h-8 rounded-[4px] text-xs font-medium flex items-center justify-center border transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? "bg-[#DB4444] text-white border-[#DB4444]"
                        : "bg-white text-black border-gray-400 hover:border-black hover:-translate-y-0.5"
                    }`}
                  >
                    {sz}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center gap-3.5 pt-2">
            <div className="inline-flex items-center h-11 border border-gray-400 rounded-[4px] overflow-hidden">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="w-10 h-full flex items-center justify-center text-black hover:bg-[#DB4444] hover:text-white active:scale-95 transition-colors duration-200 cursor-pointer"
              >
                <Minus className="w-4 h-4 pointer-events-none" />
              </button>

              <span className="w-14 h-full flex items-center justify-center text-base font-medium text-black border-x border-gray-400 tabular-nums select-none">
                {quantity}
              </span>

              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(99, q + 1))}
                aria-label="Increase quantity"
                className="w-10 h-full flex items-center justify-center bg-[#DB4444] text-white hover:bg-[#c53939] active:scale-95 transition-colors duration-200 cursor-pointer"
              >
                <Plus className="w-4 h-4 pointer-events-none" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => addToCart(true)}
              className="flex-1 sm:flex-initial sm:px-11 h-11 rounded-[4px] bg-[#DB4444] text-white text-sm sm:text-base font-medium hover:bg-[#c53939] hover:-translate-y-0.5 hover:shadow-md active:scale-95 transition-all duration-200 cursor-pointer"
            >
              Buy Now
            </button>

            <button
              type="button"
              onClick={handleToggleWishlist}
              aria-label={
                isWishlisted ? "Remove from wishlist" : "Add to wishlist"
              }
              className={`w-11 h-11 rounded-[4px] border flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 active:scale-95 cursor-pointer shrink-0 ${
                isWishlisted
                  ? "bg-[#DB4444] border-[#DB4444] text-white"
                  : "border-gray-400 text-black hover:border-black hover:bg-[#F5F5F5]"
              }`}
            >
              <Heart
                className={`w-5 h-5 pointer-events-none ${
                  isWishlisted ? "fill-white" : ""
                }`}
              />
            </button>
          </div>

          <div className="border border-gray-400 rounded-[4px] divide-y divide-gray-400 mt-6">
            <div className="flex items-center gap-4 px-5 py-4">
              <Truck className="w-8 h-8 text-black shrink-0 stroke-[1.6]" />
              <div>
                <p className="text-base font-medium text-black">
                  Free Delivery
                </p>
                <p className="text-xs font-medium text-black underline underline-offset-2 mt-1">
                  Enter your postal code for Delivery Availability
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 px-5 py-4">
              <RotateCcw className="w-7 h-7 text-black shrink-0 stroke-[1.6]" />
              <div>
                <p className="text-base font-medium text-black">
                  Return Delivery
                </p>
                <p className="text-xs font-medium text-black mt-1">
                  Free 30 Days Delivery Returns.{" "}
                  <Link
                    href="/about"
                    className="underline underline-offset-2 hover:text-[#DB4444] transition-colors"
                  >
                    Details
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section>
        <div className="flex items-center gap-3.5 mb-8">
          <span className="w-5 h-9 bg-[#DB4444] rounded-sm" />
          <h2 className="text-lg sm:text-xl font-normal text-black">
            Related Item
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
          {relatedProducts.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>
    </div>
  );
}
