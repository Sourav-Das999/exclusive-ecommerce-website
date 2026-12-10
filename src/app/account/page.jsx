"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const ORDERS_STORAGE_KEY = "exclusive_orders";
const PROFILE_STORAGE_KEY = "exclusive_profile";
const USER_STORAGE_KEY = "exclusive_user";

const defaultProfile = {
  firstName: "Sourav",
  lastName: "Das",
  email: "sourav@example.com",
  address: "Uttara, Dhaka, Bangladesh",
};

export default function AccountPage() {
  const [activeTab, setActiveTab] = useState("profile");
  const [profile, setProfile] = useState(defaultProfile);
  const [savedSnapshot, setSavedSnapshot] = useState(defaultProfile);

  const [passwords, setPasswords] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [orders, setOrders] = useState([]);
  const [statusMessage, setStatusMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    try {
      const savedProfile = JSON.parse(
        localStorage.getItem(PROFILE_STORAGE_KEY) || "null",
      );
      const savedUser = JSON.parse(
        localStorage.getItem(USER_STORAGE_KEY) || "null",
      );

      let initial = { ...defaultProfile };

      if (savedProfile && typeof savedProfile === "object") {
        initial = { ...initial, ...savedProfile };
      } else if (savedUser && typeof savedUser === "object") {
        const fullName = String(savedUser.name || "").trim();
        const parts = fullName.split(/\s+/).filter(Boolean);
        initial = {
          firstName:
            savedUser.firstName || parts[0] || defaultProfile.firstName,
          lastName:
            savedUser.lastName ||
            parts.slice(1).join(" ") ||
            defaultProfile.lastName,
          email: savedUser.email || defaultProfile.email,
          address: savedUser.address || defaultProfile.address,
        };
      }

      setProfile(initial);
      setSavedSnapshot(initial);
    } catch (err) {
      console.error("Failed to load profile:", err);
    }

    const syncOrders = () => {
      try {
        const rawOrders = JSON.parse(
          localStorage.getItem(ORDERS_STORAGE_KEY) || "[]",
        );
        setOrders(Array.isArray(rawOrders) ? rawOrders : []);
      } catch (err) {
        console.error("Failed to load orders:", err);
      }
    };

    syncOrders();
    window.addEventListener("storage", syncOrders);
    return () => window.removeEventListener("storage", syncOrders);
  }, []);

  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    setProfile((prev) => ({ ...prev, [name]: value }));
    if (statusMessage) setStatusMessage("");
    if (errorMessage) setErrorMessage("");
  };

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswords((prev) => ({ ...prev, [name]: value }));
    if (statusMessage) setStatusMessage("");
    if (errorMessage) setErrorMessage("");
  };

  const handleCancel = () => {
    setProfile(savedSnapshot);
    setPasswords({
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    });
    setErrorMessage("");
    setStatusMessage("Changes reverted.");
  };

  const handleSaveChanges = (e) => {
    e.preventDefault();
    setStatusMessage("");
    setErrorMessage("");

    if (!profile.firstName.trim() || !profile.email.trim()) {
      setErrorMessage("First Name and Email are required.");
      return;
    }

    const wantsPasswordUpdate =
      passwords.currentPassword ||
      passwords.newPassword ||
      passwords.confirmPassword;

    if (wantsPasswordUpdate) {
      if (!passwords.currentPassword.trim()) {
        setErrorMessage("Please enter your current password.");
        return;
      }
      if (passwords.newPassword.length < 6) {
        setErrorMessage("New password must be at least 6 characters.");
        return;
      }
      if (passwords.newPassword !== passwords.confirmPassword) {
        setErrorMessage("New password and Confirm password do not match.");
        return;
      }
    }

    try {
      localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
      const existingUser = JSON.parse(
        localStorage.getItem(USER_STORAGE_KEY) || "{}",
      );
      localStorage.setItem(
        USER_STORAGE_KEY,
        JSON.stringify({
          ...existingUser,
          name: `${profile.firstName.trim()} ${profile.lastName.trim()}`.trim(),
          email: profile.email.trim(),
          address: profile.address.trim(),
        }),
      );
      window.dispatchEvent(new Event("auth-change"));
    } catch (err) {
      console.error("Failed to save profile:", err);
    }

    setSavedSnapshot(profile);
    setPasswords({
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    });
    setStatusMessage("Profile changes saved successfully!");
  };

  const handleCancelOrder = (orderId) => {
    const updated = orders.map((ord) =>
      ord.id === orderId ? { ...ord, status: "Cancelled" } : ord,
    );
    setOrders(updated);
    try {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(updated));
    } catch (err) {
      console.error("Failed to update order status:", err);
    }
  };

  const displayedOrders =
    activeTab === "cancellations"
      ? orders.filter((ord) => ord.status === "Cancelled")
      : orders;

  const displayName =
    `${savedSnapshot.firstName} ${savedSnapshot.lastName}`.trim() || "User";

  return (
    <div className="max-w-7xl mx-auto px-4 pt-12 pb-24">
      {/* Top Bar: Breadcrumb + Welcome */}
      <div className="flex flex-wrap items-center justify-between gap-4 text-sm mb-16">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2.5 text-gray-500"
        >
          <Link href="/" className="hover:text-black transition-colors">
            Home
          </Link>
          <span>/</span>
          <span className="text-black font-medium">My Account</span>
        </nav>

        <p className="text-black">
          Welcome!{" "}
          <span className="text-[#DB4444] font-medium">{displayName}</span>
        </p>
      </div>

      {/* Main Two-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        {/* Left Sidebar Navigation */}
        <aside className="lg:col-span-3 space-y-6 text-sm">
          <div className="space-y-3">
            <h2 className="text-base font-medium text-black">
              Manage My Account
            </h2>
            <ul className="pl-6 space-y-2">
              <li>
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab("profile");
                    setStatusMessage("");
                    setErrorMessage("");
                  }}
                  className={`cursor-pointer transition-colors ${
                    activeTab === "profile"
                      ? "text-[#DB4444] font-medium"
                      : "text-gray-500 hover:text-black"
                  }`}
                >
                  My Profile
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab("address");
                    setStatusMessage("");
                    setErrorMessage("");
                  }}
                  className={`cursor-pointer transition-colors ${
                    activeTab === "address"
                      ? "text-[#DB4444] font-medium"
                      : "text-gray-500 hover:text-black"
                  }`}
                >
                  Address Book
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab("payment");
                    setStatusMessage("");
                    setErrorMessage("");
                  }}
                  className={`cursor-pointer transition-colors ${
                    activeTab === "payment"
                      ? "text-[#DB4444] font-medium"
                      : "text-gray-500 hover:text-black"
                  }`}
                >
                  My Payment Options
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="text-base font-medium text-black">My Orders</h2>
            <ul className="pl-6 space-y-2">
              <li>
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab("orders");
                    setStatusMessage("");
                    setErrorMessage("");
                  }}
                  className={`cursor-pointer transition-colors ${
                    activeTab === "orders"
                      ? "text-[#DB4444] font-medium"
                      : "text-gray-500 hover:text-black"
                  }`}
                >
                  My Orders ({orders.length})
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab("orders");
                    setStatusMessage("");
                    setErrorMessage("");
                  }}
                  className="text-gray-500 hover:text-black cursor-pointer transition-colors"
                >
                  My Returns
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab("cancellations");
                    setStatusMessage("");
                    setErrorMessage("");
                  }}
                  className={`cursor-pointer transition-colors ${
                    activeTab === "cancellations"
                      ? "text-[#DB4444] font-medium"
                      : "text-gray-500 hover:text-black"
                  }`}
                >
                  My Cancellations
                </button>
              </li>
            </ul>
          </div>

          <div>
            <Link
              href="/wishlist"
              className="text-base font-medium text-black hover:text-[#DB4444] transition-colors"
            >
              My WishList
            </Link>
          </div>
        </aside>

        {/* Right Content Card */}
        <div className="lg:col-span-9 bg-white rounded-[4px] shadow-[0_1px_13px_rgba(0,0,0,0.05)] border border-gray-100 px-6 sm:px-16 py-10">
          {statusMessage && (
            <div className="mb-6 rounded-[4px] bg-[#00FF66]/15 border border-[#00FF66]/40 px-4 py-3 text-sm font-medium text-black">
              {statusMessage}
            </div>
          )}

          {errorMessage && (
            <div className="mb-6 rounded-[4px] bg-[#DB4444]/10 border border-[#DB4444] px-4 py-3 text-sm font-medium text-[#DB4444]">
              {errorMessage}
            </div>
          )}

          {activeTab === "profile" && (
            <form onSubmit={handleSaveChanges} className="space-y-6">
              <h1 className="text-xl font-medium text-[#DB4444]">
                Edit Your Profile
              </h1>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-10">
                <div>
                  <label
                    htmlFor="firstName"
                    className="block text-sm text-black mb-2"
                  >
                    First Name
                  </label>
                  <input
                    id="firstName"
                    name="firstName"
                    type="text"
                    value={profile.firstName}
                    onChange={handleProfileChange}
                    className="w-full h-12 bg-[#F5F5F5] rounded-[4px] px-4 text-sm text-black outline-none border border-transparent focus:border-gray-300 transition"
                  />
                </div>

                <div>
                  <label
                    htmlFor="lastName"
                    className="block text-sm text-black mb-2"
                  >
                    Last Name
                  </label>
                  <input
                    id="lastName"
                    name="lastName"
                    type="text"
                    value={profile.lastName}
                    onChange={handleProfileChange}
                    className="w-full h-12 bg-[#F5F5F5] rounded-[4px] px-4 text-sm text-black outline-none border border-transparent focus:border-gray-300 transition"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-10">
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm text-black mb-2"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={profile.email}
                    onChange={handleProfileChange}
                    className="w-full h-12 bg-[#F5F5F5] rounded-[4px] px-4 text-sm text-black outline-none border border-transparent focus:border-gray-300 transition"
                  />
                </div>

                <div>
                  <label
                    htmlFor="address"
                    className="block text-sm text-black mb-2"
                  >
                    Address
                  </label>
                  <input
                    id="address"
                    name="address"
                    type="text"
                    value={profile.address}
                    onChange={handleProfileChange}
                    className="w-full h-12 bg-[#F5F5F5] rounded-[4px] px-4 text-sm text-black outline-none border border-transparent focus:border-gray-300 transition"
                  />
                </div>
              </div>

              {/* Password Changes */}
              <div className="space-y-4 pt-2">
                <p className="text-sm text-black">Password Changes</p>

                <input
                  name="currentPassword"
                  type="password"
                  value={passwords.currentPassword}
                  onChange={handlePasswordChange}
                  placeholder="Current Passwod"
                  className="w-full h-12 bg-[#F5F5F5] rounded-[4px] px-4 text-sm text-black placeholder:text-gray-400 outline-none border border-transparent focus:border-gray-300 transition"
                />

                <input
                  name="newPassword"
                  type="password"
                  value={passwords.newPassword}
                  onChange={handlePasswordChange}
                  placeholder="New Passwod"
                  className="w-full h-12 bg-[#F5F5F5] rounded-[4px] px-4 text-sm text-black placeholder:text-gray-400 outline-none border border-transparent focus:border-gray-300 transition"
                />

                <input
                  name="confirmPassword"
                  type="password"
                  value={passwords.confirmPassword}
                  onChange={handlePasswordChange}
                  placeholder="Confirm New Passwod"
                  className="w-full h-12 bg-[#F5F5F5] rounded-[4px] px-4 text-sm text-black placeholder:text-gray-400 outline-none border border-transparent focus:border-gray-300 transition"
                />
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-end gap-6 pt-3">
                <button
                  type="button"
                  onClick={handleCancel}
                  className="text-sm text-black hover:text-[#DB4444] transition-colors cursor-pointer"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="h-13 px-11 rounded-[4px] bg-[#DB4444] text-white text-sm sm:text-base font-medium hover:bg-[#c53939] hover:-translate-y-0.5 hover:shadow-md active:scale-95 transition-all duration-200 cursor-pointer"
                >
                  Save Changes
                </button>
              </div>
            </form>
          )}

          {activeTab === "address" && (
            <div className="space-y-6">
              <h1 className="text-xl font-medium text-[#DB4444]">
                Address Book
              </h1>
              <div className="bg-[#F5F5F5] rounded-[4px] p-5 space-y-2 text-sm">
                <p className="font-semibold text-black">{displayName}</p>
                <p className="text-gray-600">{profile.address}</p>
                <p className="text-gray-600">{profile.email}</p>
              </div>
              <button
                type="button"
                onClick={() => setActiveTab("profile")}
                className="bg-[#DB4444] text-white px-7 py-3 rounded-[4px] text-sm font-medium hover:bg-[#c53939] transition cursor-pointer"
              >
                Update Address
              </button>
            </div>
          )}

          {activeTab === "payment" && (
            <div className="space-y-5">
              <h1 className="text-xl font-medium text-[#DB4444]">
                My Payment Options
              </h1>
              <div className="bg-[#F5F5F5] rounded-[4px] p-5 text-sm text-gray-600 space-y-2">
                <p className="font-medium text-black">
                  Default: Cash on delivery
                </p>
                <p>
                  You can also choose Bank / Card / Mobile Banking at checkout.
                </p>
              </div>
            </div>
          )}

          {(activeTab === "orders" || activeTab === "cancellations") && (
            <div className="space-y-6">
              <div className="flex items-center justify-between gap-4">
                <h1 className="text-xl font-medium text-[#DB4444]">
                  {activeTab === "cancellations"
                    ? "My Cancellations"
                    : "My Orders"}
                </h1>
                <Link
                  href="/products"
                  className="text-sm font-medium text-black hover:text-[#DB4444] underline"
                >
                  Shop More
                </Link>
              </div>

              {displayedOrders.length === 0 ? (
                <div className="bg-[#F5F5F5] rounded-[4px] p-8 text-center space-y-4">
                  <p className="text-sm text-gray-600">
                    {activeTab === "cancellations"
                      ? "No cancelled orders found."
                      : "You haven't placed any orders yet."}
                  </p>
                  <Link
                    href="/products"
                    className="inline-block bg-[#DB4444] text-white px-7 py-3 rounded-[4px] text-sm font-medium hover:bg-[#c53939] transition"
                  >
                    Explore Products
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {displayedOrders.map((ord) => (
                    <div
                      key={ord.id}
                      className="border border-gray-200 rounded-[4px] p-5 space-y-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gray-100 pb-3 text-sm">
                        <div>
                          <span className="font-semibold text-black">
                            {ord.id}
                          </span>
                          <span className="text-gray-400 mx-2">•</span>
                          <span className="text-gray-500">{ord.date}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <span
                            className={`px-2.5 py-0.5 rounded text-xs font-medium ${
                              ord.status === "Cancelled"
                                ? "bg-red-100 text-[#DB4444]"
                                : "bg-emerald-100 text-emerald-700"
                            }`}
                          >
                            {ord.status}
                          </span>
                          <span className="font-semibold text-black tabular-nums">
                            ${ord.total}
                          </span>
                        </div>
                      </div>

                      <div className="space-y-1.5 text-xs text-gray-600">
                        {(ord.items || []).map((item, i) => (
                          <div
                            key={`${item.id}-${i}`}
                            className="flex items-center justify-between"
                          >
                            <span>
                              {item.title} × {item.qty || 1}
                            </span>
                            <span className="tabular-nums">
                              ${Number(item.price || 0) * Number(item.qty || 1)}
                            </span>
                          </div>
                        ))}
                      </div>

                      {ord.status !== "Cancelled" && (
                        <div className="pt-2 flex justify-end">
                          <button
                            type="button"
                            onClick={() => handleCancelOrder(ord.id)}
                            className="text-xs font-medium text-[#DB4444] hover:underline cursor-pointer"
                          >
                            Cancel Order
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
