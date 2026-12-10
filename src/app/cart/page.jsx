"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronUp, ChevronDown, X } from "lucide-react";

const CART_STORAGE_KEY = "exclusive_cart";

const defaultCartItems = [
  {
    id: 3,
    title: "LCD Monitor",
    price: 650,
    qty: 1,
    image: "/images/products/monitor.png",
  },
  {
    id: 1,
    title: "H1 Gamepad",
    price: 550,
    qty: 2,
    image: "/images/products/gamepad.png",
  },
];

export default function CartPage() {
  const [cartItems, setCartItems] = useState([]);
  const [draftQuantities, setDraftQuantities] = useState({});
  const [couponInput, setCouponInput] = useState("");
  const [discountPercent, setDiscountPercent] = useState(0);
  const [statusMessage, setStatusMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const syncDrafts = (items) => {
    const nextDrafts = {};
    items.forEach((item) => {
      nextDrafts[item.id] = item.qty;
    });
    setDraftQuantities(nextDrafts);
  };

  const loadCart = () => {
    try {
      const raw = localStorage.getItem(CART_STORAGE_KEY);
      if (raw === null) {
        localStorage.setItem(
          CART_STORAGE_KEY,
          JSON.stringify(defaultCartItems),
        );
        setCartItems(defaultCartItems);
        syncDrafts(defaultCartItems);
        return;
      }
      const parsed = JSON.parse(raw);
      const list = Array.isArray(parsed) ? parsed : [];
      setCartItems(list);
      syncDrafts(list);
    } catch (err) {
      console.error("Failed to load cart:", err);
      setCartItems(defaultCartItems);
      syncDrafts(defaultCartItems);
    }
  };

  useEffect(() => {
    loadCart();
    window.addEventListener("cart-change", loadCart);
    window.addEventListener("storage", loadCart);
    return () => {
      window.removeEventListener("cart-change", loadCart);
      window.removeEventListener("storage", loadCart);
    };
  }, []);

  const persistCart = (nextItems, message = "") => {
    setCartItems(nextItems);
    syncDrafts(nextItems);
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(nextItems));
      window.dispatchEvent(new Event("cart-change"));
    } catch (err) {
      console.error("Failed to save cart:", err);
    }
    if (message) {
      setStatusMessage(message);
      setErrorMessage("");
    }
  };

  const handleQtyStep = (id, delta) => {
    setDraftQuantities((prev) => {
      const current = Number(prev[id] ?? 1);
      const updated = Math.max(1, Math.min(99, current + delta));
      return { ...prev, [id]: updated };
    });
  };

  const handleQtyInputChange = (id, value) => {
    const cleaned = value.replace(/\D/g, "");
    setDraftQuantities((prev) => ({
      ...prev,
      [id]: cleaned === "" ? "" : Math.max(1, Math.min(99, Number(cleaned))),
    }));
  };

  const handleUpdateCart = () => {
    const updatedItems = cartItems.map((item) => {
      const rawQty = Number(draftQuantities[item.id]);
      const validQty = !rawQty || rawQty < 1 ? 1 : Math.min(99, rawQty);
      return { ...item, qty: validQty };
    });
    persistCart(updatedItems, "Cart updated successfully.");
  };

  const handleRemoveItem = (id) => {
    const filtered = cartItems.filter((item) => item.id !== id);
    persistCart(filtered, "Item removed from cart.");
  };

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    const code = couponInput.trim().toUpperCase();
    if (!code) {
      setErrorMessage("Please enter a coupon code.");
      setStatusMessage("");
      return;
    }

    if (code === "SAVE10" || code === "EXCLUSIVE10") {
      setDiscountPercent(10);
      setErrorMessage("");
      setStatusMessage(`Coupon "${code}" applied (10% off).`);
    } else if (code === "SAVE20") {
      setDiscountPercent(20);
      setErrorMessage("");
      setStatusMessage(`Coupon "${code}" applied (20% off).`);
    } else {
      setDiscountPercent(0);
      setStatusMessage("");
      setErrorMessage("Invalid coupon code. Try SAVE10 or SAVE20.");
    }
  };

  const subtotal = cartItems.reduce(
    (sum, item) => sum + Number(item.price) * Number(item.qty),
    0,
  );
  const discountAmount = (subtotal * discountPercent) / 100;
  const total = Math.max(0, subtotal - discountAmount);

  return (
    <div className="max-w-7xl mx-auto px-4 pt-12 pb-24">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="text-sm text-gray-500 mb-12">
        <Link
          href="/"
          className="hover:text-black transition-colors duration-200"
        >
          Home
        </Link>
        <span className="mx-3">/</span>
        <span className="text-black font-medium">Cart</span>
      </nav>

      {statusMessage && (
        <div className="mb-6 rounded bg-[#F5F5F5] border-l-4 border-[#DB4444] px-4 py-3 text-sm font-medium text-black">
          {statusMessage}
        </div>
      )}

      {errorMessage && (
        <div className="mb-6 rounded bg-red-50 border-l-4 border-[#DB4444] px-4 py-3 text-sm font-medium text-[#DB4444]">
          {errorMessage}
        </div>
      )}

      {cartItems.length > 0 ? (
        <>
          {/* Cart Table / Rows */}
          <div className="w-full overflow-x-auto mb-6">
            <div className="min-w-[640px] space-y-6">
              {/* Header Bar */}
              <div className="grid grid-cols-4 items-center bg-white rounded-[4px] shadow-[0_1px_13px_rgba(0,0,0,0.05)] px-8 py-5 text-sm sm:text-base font-normal text-black">
                <div>Product</div>
                <div>Price</div>
                <div>Quantity</div>
                <div className="text-right">Subtotal</div>
              </div>

              {/* Product Rows */}
              {cartItems.map((item) => {
                const activeQty = draftQuantities[item.id] ?? item.qty;
                const rowSubtotal = item.price * item.qty;

                return (
                  <div
                    key={item.id}
                    className="group grid grid-cols-4 items-center bg-white rounded-[4px] shadow-[0_1px_13px_rgba(0,0,0,0.05)] px-8 py-5 text-sm sm:text-base text-black transition-all duration-200 hover:shadow-md"
                  >
                    {/* Product + Red Remove Badge */}
                    <div className="flex items-center gap-4 pr-3">
                      <div className="relative shrink-0">
                        <button
                          type="button"
                          onClick={() => handleRemoveItem(item.id)}
                          aria-label={`Remove ${item.title}`}
                          className="w-5 h-5 rounded-full bg-[#DB4444] text-white flex items-center justify-center shadow-sm hover:bg-[#c53939] hover:scale-110 active:scale-95 transition-all duration-200 cursor-pointer"
                        >
                          <X className="w-3 h-3 stroke-[2.5] pointer-events-none" />
                        </button>
                      </div>

                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-12 h-12 object-contain shrink-0 transition-transform duration-300 group-hover:scale-105"
                      />

                      <Link
                        href={`/products/${item.id}`}
                        className="font-normal text-black hover:text-[#DB4444] transition-colors duration-200 truncate"
                      >
                        {item.title}
                      </Link>
                    </div>

                    {/* Price */}
                    <div className="font-normal text-black">${item.price}</div>

                    {/* Quantity Stepper Box */}
                    <div>
                      <div className="inline-flex items-center justify-between w-[74px] h-11 px-3 border border-gray-300 rounded-[4px] bg-white focus-within:border-black transition-colors duration-200">
                        <input
                          type="text"
                          inputMode="numeric"
                          aria-label={`Quantity for ${item.title}`}
                          value={activeQty}
                          onChange={(e) =>
                            handleQtyInputChange(item.id, e.target.value)
                          }
                          className="w-7 text-sm text-black outline-none bg-transparent tabular-nums"
                        />
                        <div className="flex flex-col text-black">
                          <button
                            type="button"
                            onClick={() => handleQtyStep(item.id, 1)}
                            aria-label={`Increase quantity for ${item.title}`}
                            className="hover:text-[#DB4444] active:scale-90 transition-colors cursor-pointer leading-none"
                          >
                            <ChevronUp className="w-3.5 h-3.5 pointer-events-none" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleQtyStep(item.id, -1)}
                            aria-label={`Decrease quantity for ${item.title}`}
                            className="hover:text-[#DB4444] active:scale-90 transition-colors cursor-pointer leading-none"
                          >
                            <ChevronDown className="w-3.5 h-3.5 pointer-events-none" />
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Subtotal */}
                    <div className="text-right font-normal text-black tabular-nums">
                      ${rowSubtotal}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Action Buttons Row */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-20">
            <Link
              href="/products"
              className="border border-gray-400 text-black px-10 py-3.5 rounded-[4px] text-sm sm:text-base font-medium hover:bg-black hover:text-white hover:border-black hover:-translate-y-0.5 active:scale-95 transition-all duration-200"
            >
              Return To Shop
            </Link>

            <button
              type="button"
              onClick={handleUpdateCart}
              className="border border-gray-400 text-black px-10 py-3.5 rounded-[4px] text-sm sm:text-base font-medium hover:bg-black hover:text-white hover:border-black hover:-translate-y-0.5 active:scale-95 transition-all duration-200 cursor-pointer"
            >
              Update Cart
            </button>
          </div>

          {/* Bottom Section: Coupon + Cart Total Box */}
          <div className="flex flex-col lg:flex-row items-start justify-between gap-12">
            {/* Coupon Form */}
            <form
              onSubmit={handleApplyCoupon}
              className="flex flex-wrap sm:flex-nowrap items-center gap-4 w-full lg:w-auto"
            >
              <input
                type="text"
                placeholder="Coupon Code"
                value={couponInput}
                onChange={(e) => setCouponInput(e.target.value)}
                className="w-full sm:w-72 border border-black rounded-[4px] px-5 py-3.5 text-sm sm:text-base text-black placeholder:text-gray-400 outline-none focus:border-[#DB4444] transition-colors duration-200"
              />
              <button
                type="submit"
                className="w-full sm:w-auto bg-[#DB4444] text-white px-10 py-3.5 rounded-[4px] text-sm sm:text-base font-medium hover:bg-[#c53939] hover:-translate-y-0.5 hover:shadow-md active:scale-95 transition-all duration-200 cursor-pointer shrink-0"
              >
                Apply Coupon
              </button>
            </form>

            {/* Cart Total Summary Card */}
            <div className="w-full lg:w-[470px] border-[1.5px] border-black rounded-[4px] px-6 py-8">
              <h2 className="text-xl font-medium text-black mb-6">
                Cart Total
              </h2>

              <div className="space-y-4 text-sm sm:text-base text-black">
                <div className="flex items-center justify-between pb-4 border-b border-gray-300">
                  <span>Subtotal:</span>
                  <span className="tabular-nums">${subtotal}</span>
                </div>

                {discountPercent > 0 && (
                  <div className="flex items-center justify-between pb-4 border-b border-gray-300 text-emerald-700">
                    <span>Discount ({discountPercent}%):</span>
                    <span className="tabular-nums">
                      -${discountAmount.toFixed(0)}
                    </span>
                  </div>
                )}

                <div className="flex items-center justify-between pb-4 border-b border-gray-300">
                  <span>Shipping:</span>
                  <span>Free</span>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <span>Total:</span>
                  <span className="tabular-nums">${total.toFixed(0)}</span>
                </div>
              </div>

              <div className="mt-6 flex justify-center">
                <Link
                  href="/checkout"
                  className="bg-[#DB4444] text-white px-10 py-3.5 rounded-[4px] text-sm sm:text-base font-medium hover:bg-[#c53939] hover:-translate-y-0.5 hover:shadow-md active:scale-95 transition-all duration-200"
                >
                  Proceeds to checkout
                </Link>
              </div>
            </div>
          </div>
        </>
      ) : (
        <div className="bg-[#F5F5F5] rounded-[4px] py-16 px-6 text-center">
          <h2 className="text-xl font-medium text-black mb-2">
            Your cart is empty
          </h2>
          <p className="text-sm text-gray-600 mb-6">
            Add products from the shop or wishlist to see them here.
          </p>
          <Link
            href="/products"
            className="inline-block bg-[#DB4444] text-white px-9 py-3.5 rounded-[4px] text-sm sm:text-base font-medium hover:bg-[#c53939] hover:-translate-y-0.5 active:scale-95 transition-all duration-200"
          >
            Return To Shop
          </Link>
        </div>
      )}
    </div>
  );
}
