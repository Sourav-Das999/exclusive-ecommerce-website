"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { allProducts } from "../../data/products";

const CART_STORAGE_KEY = "exclusive_cart";
const ORDERS_STORAGE_KEY = "exclusive_orders";
const BILLING_STORAGE_KEY = "exclusive_billing_info";

const fallbackCartItems = [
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
    price: 1100,
    qty: 1,
    image: "/images/products/gamepad.png",
  },
];

export default function CheckoutPage() {
  const [cartItems, setCartItems] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);

  const [formData, setFormData] = useState({
    firstName: "",
    companyName: "",
    streetAddress: "",
    apartment: "",
    townCity: "",
    phoneNumber: "",
    emailAddress: "",
    saveInfo: true,
  });

  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [couponCode, setCouponCode] = useState("");
  const [discountPercent, setDiscountPercent] = useState(0);
  const [couponMessage, setCouponMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [orderPlaced, setOrderPlaced] = useState(null);

  useEffect(() => {
    try {
      const savedCart = JSON.parse(
        localStorage.getItem(CART_STORAGE_KEY) || "[]",
      );
      if (Array.isArray(savedCart) && savedCart.length > 0) {
        const normalized = savedCart.map((item) => {
          const matched = allProducts.find((p) => p.id === item.id);
          return {
            id: item.id,
            title: item.title || matched?.title || "Product",
            price: Number(item.price ?? matched?.price ?? 0),
            qty: Number(item.qty || 1),
            image:
              item.image || matched?.image || "/images/products/gamepad.png",
            color: item.color || "",
            size: item.size || "",
          };
        });
        setCartItems(normalized);
      } else {
        setCartItems(fallbackCartItems);
      }
    } catch (err) {
      console.error("Failed to load cart for checkout:", err);
      setCartItems(fallbackCartItems);
    }

    try {
      const savedBilling = JSON.parse(
        localStorage.getItem(BILLING_STORAGE_KEY) || "null",
      );
      if (savedBilling && typeof savedBilling === "object") {
        setFormData((prev) => ({
          ...prev,
          ...savedBilling,
          saveInfo: savedBilling.saveInfo !== false,
        }));
      }
    } catch (err) {
      console.error("Failed to load saved billing info:", err);
    }

    setIsLoaded(true);
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    if (errorMessage) setErrorMessage("");
  };

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    const code = couponCode.trim().toUpperCase();
    if (!code) {
      setDiscountPercent(0);
      setCouponMessage("Please enter a coupon code (e.g. SAVE10).");
      return;
    }
    if (code === "SAVE10" || code === "EXCLUSIVE10") {
      setDiscountPercent(10);
      setCouponMessage("10% coupon discount applied!");
    } else if (code === "SAVE20") {
      setDiscountPercent(20);
      setCouponMessage("20% coupon discount applied!");
    } else {
      setDiscountPercent(0);
      setCouponMessage("Invalid code. Try SAVE10 or SAVE20.");
    }
  };

  const subtotal = cartItems.reduce(
    (sum, item) => sum + Number(item.price || 0) * Number(item.qty || 1),
    0,
  );
  const discountAmount = Math.round((subtotal * discountPercent) / 100);
  const shippingCost = 0;
  const totalAmount = Math.max(0, subtotal - discountAmount + shippingCost);

  const handlePlaceOrder = (e) => {
    e.preventDefault();

    if (
      !formData.firstName.trim() ||
      !formData.streetAddress.trim() ||
      !formData.townCity.trim() ||
      !formData.phoneNumber.trim() ||
      !formData.emailAddress.trim()
    ) {
      setErrorMessage(
        "Please fill in all required (*) billing details before placing your order.",
      );
      window.scrollTo({ top: 120, behavior: "smooth" });
      return;
    }

    if (formData.saveInfo) {
      try {
        localStorage.setItem(BILLING_STORAGE_KEY, JSON.stringify(formData));
      } catch (err) {
        console.error("Failed to save billing info:", err);
      }
    }

    const newOrder = {
      id: `ORD-${Date.now().toString().slice(-6)}`,
      date: new Date().toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      }),
      status: "Pending",
      paymentMethod: paymentMethod === "bank" ? "Bank" : "Cash on delivery",
      billing: formData,
      items: cartItems,
      subtotal,
      discountAmount,
      total: totalAmount,
    };

    try {
      const existingOrders = JSON.parse(
        localStorage.getItem(ORDERS_STORAGE_KEY) || "[]",
      );
      const nextOrders = Array.isArray(existingOrders)
        ? [newOrder, ...existingOrders]
        : [newOrder];
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(nextOrders));
      localStorage.removeItem(CART_STORAGE_KEY);
      window.dispatchEvent(new Event("cart-change"));
    } catch (err) {
      console.error("Failed to save order:", err);
    }

    setErrorMessage("");
    setOrderPlaced(newOrder);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 pt-12 pb-24">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="text-sm text-gray-500 mb-14 flex flex-wrap items-center gap-2.5"
      >
        <Link href="/account" className="hover:text-black transition-colors">
          Account
        </Link>
        <span>/</span>
        <Link href="/account" className="hover:text-black transition-colors">
          My Account
        </Link>
        <span>/</span>
        <Link href="/products" className="hover:text-black transition-colors">
          Product
        </Link>
        <span>/</span>
        <Link href="/cart" className="hover:text-black transition-colors">
          View Cart
        </Link>
        <span>/</span>
        <span className="text-black font-medium">CheckOut</span>
      </nav>

      {orderPlaced ? (
        <div className="max-w-2xl mx-auto bg-[#F5F5F5] rounded-[4px] p-8 sm:p-10 space-y-6">
          <div className="space-y-2">
            <span className="inline-block bg-[#00FF66]/20 text-black text-xs font-semibold px-3 py-1 rounded">
              Order Confirmed
            </span>
            <h1 className="text-2xl sm:text-3xl font-medium text-black">
              Thank you, {orderPlaced.billing.firstName}!
            </h1>
            <p className="text-sm text-gray-600">
              Order ID:{" "}
              <span className="font-semibold text-black">{orderPlaced.id}</span>{" "}
              • Payment:{" "}
              <span className="font-medium text-black">
                {orderPlaced.paymentMethod}
              </span>
            </p>
          </div>

          <div className="border-t border-b border-gray-300 py-4 space-y-3 text-sm">
            {orderPlaced.items.map((item, idx) => (
              <div
                key={`${item.id}-${idx}`}
                className="flex items-center justify-between"
              >
                <span className="text-black">
                  {item.title} × {item.qty}
                </span>
                <span className="text-black tabular-nums">
                  ${(Number(item.price) * Number(item.qty)).toFixed(0)}
                </span>
              </div>
            ))}
            <div className="flex items-center justify-between pt-2 border-t border-gray-200 font-semibold text-base">
              <span>Total Paid / Payable</span>
              <span className="tabular-nums">${orderPlaced.total}</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/products"
              className="bg-[#DB4444] text-white px-8 py-3.5 rounded-[4px] text-sm font-medium hover:bg-[#c53939] transition"
            >
              Continue Shopping
            </Link>
            <Link
              href="/orders"
              className="border border-black text-black px-6 py-3.5 rounded-[4px] text-sm font-medium hover:bg-black hover:text-white transition"
            >
              View My Orders
            </Link>
          </div>
        </div>
      ) : (
        <>
          <h1 className="text-3xl sm:text-4xl font-medium tracking-wide text-black mb-10">
            Billing Details
          </h1>

          {errorMessage && (
            <div className="mb-8 rounded-[4px] bg-[#DB4444]/10 border border-[#DB4444] px-4 py-3 text-sm font-medium text-[#DB4444]">
              {errorMessage}
            </div>
          )}

          <form
            onSubmit={handlePlaceOrder}
            className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start"
          >
            {/* Left Column: Billing Form */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <label
                  htmlFor="firstName"
                  className="block text-sm text-gray-400 mb-2"
                >
                  First Name<span className="text-[#DB4444]">*</span>
                </label>
                <input
                  id="firstName"
                  name="firstName"
                  type="text"
                  required
                  value={formData.firstName}
                  onChange={handleChange}
                  className="w-full h-12 bg-[#F5F5F5] rounded-[4px] px-4 text-sm text-black outline-none border border-transparent focus:border-gray-300 transition"
                />
              </div>

              <div>
                <label
                  htmlFor="companyName"
                  className="block text-sm text-gray-400 mb-2"
                >
                  Company Name
                </label>
                <input
                  id="companyName"
                  name="companyName"
                  type="text"
                  value={formData.companyName}
                  onChange={handleChange}
                  className="w-full h-12 bg-[#F5F5F5] rounded-[4px] px-4 text-sm text-black outline-none border border-transparent focus:border-gray-300 transition"
                />
              </div>

              <div>
                <label
                  htmlFor="streetAddress"
                  className="block text-sm text-gray-400 mb-2"
                >
                  Street Address<span className="text-[#DB4444]">*</span>
                </label>
                <input
                  id="streetAddress"
                  name="streetAddress"
                  type="text"
                  required
                  value={formData.streetAddress}
                  onChange={handleChange}
                  className="w-full h-12 bg-[#F5F5F5] rounded-[4px] px-4 text-sm text-black outline-none border border-transparent focus:border-gray-300 transition"
                />
              </div>

              <div>
                <label
                  htmlFor="apartment"
                  className="block text-sm text-gray-400 mb-2"
                >
                  Apartment, floor, etc. (optional)
                </label>
                <input
                  id="apartment"
                  name="apartment"
                  type="text"
                  value={formData.apartment}
                  onChange={handleChange}
                  className="w-full h-12 bg-[#F5F5F5] rounded-[4px] px-4 text-sm text-black outline-none border border-transparent focus:border-gray-300 transition"
                />
              </div>

              <div>
                <label
                  htmlFor="townCity"
                  className="block text-sm text-gray-400 mb-2"
                >
                  Town/City<span className="text-[#DB4444]">*</span>
                </label>
                <input
                  id="townCity"
                  name="townCity"
                  type="text"
                  required
                  value={formData.townCity}
                  onChange={handleChange}
                  className="w-full h-12 bg-[#F5F5F5] rounded-[4px] px-4 text-sm text-black outline-none border border-transparent focus:border-gray-300 transition"
                />
              </div>

              <div>
                <label
                  htmlFor="phoneNumber"
                  className="block text-sm text-gray-400 mb-2"
                >
                  Phone Number<span className="text-[#DB4444]">*</span>
                </label>
                <input
                  id="phoneNumber"
                  name="phoneNumber"
                  type="tel"
                  required
                  value={formData.phoneNumber}
                  onChange={handleChange}
                  className="w-full h-12 bg-[#F5F5F5] rounded-[4px] px-4 text-sm text-black outline-none border border-transparent focus:border-gray-300 transition"
                />
              </div>

              <div>
                <label
                  htmlFor="emailAddress"
                  className="block text-sm text-gray-400 mb-2"
                >
                  Email Address<span className="text-[#DB4444]">*</span>
                </label>
                <input
                  id="emailAddress"
                  name="emailAddress"
                  type="email"
                  required
                  value={formData.emailAddress}
                  onChange={handleChange}
                  className="w-full h-12 bg-[#F5F5F5] rounded-[4px] px-4 text-sm text-black outline-none border border-transparent focus:border-gray-300 transition"
                />
              </div>

              <label className="flex items-center gap-3 pt-1 cursor-pointer select-none">
                <input
                  type="checkbox"
                  name="saveInfo"
                  checked={formData.saveInfo}
                  onChange={handleChange}
                  className="w-5 h-5 accent-[#DB4444] rounded-[4px] cursor-pointer"
                />
                <span className="text-sm text-black">
                  Save this information for faster check-out next time
                </span>
              </label>
            </div>

            {/* Right Column: Order Summary, Payment & Coupon */}
            <div className="lg:col-span-6 lg:max-w-[470px] w-full space-y-7 pt-1">
              {/* Items List */}
              <div className="space-y-6">
                {isLoaded &&
                  cartItems.map((item, idx) => {
                    const lineTotal =
                      Number(item.price || 0) * Number(item.qty || 1);
                    return (
                      <div
                        key={`${item.id}-${idx}`}
                        className="flex items-center justify-between gap-4"
                      >
                        <div className="flex items-center gap-5 min-w-0">
                          <img
                            src={item.image}
                            alt={item.title}
                            className="w-12 h-12 object-contain shrink-0"
                          />
                          <p className="text-base text-black truncate">
                            {item.title}
                            {Number(item.qty) > 1 ? ` × ${item.qty}` : ""}
                          </p>
                        </div>
                        <span className="text-base text-black tabular-nums shrink-0">
                          ${lineTotal}
                        </span>
                      </div>
                    );
                  })}
              </div>

              {/* Totals Breakdown */}
              <div className="space-y-4 pt-2">
                <div className="flex items-center justify-between text-base text-black pb-4 border-b border-gray-300">
                  <span>Subtotal:</span>
                  <span className="tabular-nums">${subtotal}</span>
                </div>

                {discountPercent > 0 && (
                  <div className="flex items-center justify-between text-sm text-[#DB4444] pb-3 border-b border-gray-200">
                    <span>Discount ({discountPercent}%):</span>
                    <span className="tabular-nums">-${discountAmount}</span>
                  </div>
                )}

                <div className="flex items-center justify-between text-base text-black pb-4 border-b border-gray-300">
                  <span>Shipping:</span>
                  <span>
                    {shippingCost === 0 ? "Free" : `$${shippingCost}`}
                  </span>
                </div>

                <div className="flex items-center justify-between text-base text-black">
                  <span>Total:</span>
                  <span className="tabular-nums">${totalAmount}</span>
                </div>
              </div>

              {/* Payment Method Radio Group */}
              <div className="space-y-5 pt-1">
                <div className="flex items-center justify-between gap-4">
                  <label className="flex items-center gap-3.5 cursor-pointer select-none">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="bank"
                      checked={paymentMethod === "bank"}
                      onChange={() => setPaymentMethod("bank")}
                      className="w-5 h-5 accent-black cursor-pointer"
                    />
                    <span className="text-base text-black">Bank</span>
                  </label>

                  <div className="flex items-center gap-2 text-[11px] font-semibold">
                    <span className="px-1.5 py-0.5 rounded bg-[#EB001B]/10 text-[#EB001B]">
                      Bkash
                    </span>
                    <span className="px-1.5 py-0.5 rounded bg-[#1A1F71]/10 text-[#1A1F71] font-bold italic">
                      VISA
                    </span>
                    <span className="inline-flex items-center">
                      <span className="w-3.5 h-3.5 rounded-full bg-[#EB001B] inline-block" />
                      <span className="w-3.5 h-3.5 rounded-full bg-[#F79E1B] -ml-1.5 inline-block" />
                    </span>
                    <span className="px-1.5 py-0.5 rounded bg-[#00579F]/10 text-[#00579F]">
                      Nagad
                    </span>
                  </div>
                </div>

                <label className="flex items-center gap-3.5 cursor-pointer select-none">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="cod"
                    checked={paymentMethod === "cod"}
                    onChange={() => setPaymentMethod("cod")}
                    className="w-5 h-5 accent-black cursor-pointer"
                  />
                  <span className="text-base text-black">Cash on delivery</span>
                </label>
              </div>

              {/* Coupon Row */}
              <div className="space-y-2 pt-1">
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                  <input
                    type="text"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    placeholder="Coupon Code"
                    className="flex-1 h-13 border border-black rounded-[4px] px-5 text-sm text-black placeholder:text-gray-400 outline-none focus:border-[#DB4444] transition"
                  />
                  <button
                    type="button"
                    onClick={handleApplyCoupon}
                    className="h-13 px-10 rounded-[4px] bg-[#DB4444] text-white text-base font-medium hover:bg-[#c53939] active:scale-95 transition-all duration-200 cursor-pointer shrink-0"
                  >
                    Apply Coupon
                  </button>
                </div>
                {couponMessage && (
                  <p className="text-xs text-gray-600">{couponMessage}</p>
                )}
              </div>

              {/* Place Order CTA */}
              <div className="pt-1">
                <button
                  type="submit"
                  className="h-13 px-11 rounded-[4px] bg-[#DB4444] text-white text-base font-medium hover:bg-[#c53939] hover:-translate-y-0.5 hover:shadow-md active:scale-95 transition-all duration-200 cursor-pointer"
                >
                  Place Order
                </button>
              </div>
            </div>
          </form>
        </>
      )}
    </div>
  );
}
