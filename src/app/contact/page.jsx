"use client";

import { useState } from "react";
import Link from "next/link";
import { Phone, Mail } from "lucide-react";

const CONTACT_MESSAGES_STORAGE_KEY = "exclusive_contact_messages";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [statusMessage, setStatusMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errorMessage) setErrorMessage("");
    if (statusMessage) setStatusMessage("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.phone.trim()
    ) {
      setErrorMessage(
        "Please fill in Your Name, Your Email, and Your Phone before sending.",
      );
      return;
    }

    const newMessage = {
      id: `MSG-${Date.now().toString().slice(-6)}`,
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      message: formData.message.trim(),
      sentAt: new Date().toLocaleString(),
    };

    try {
      const existing = JSON.parse(
        localStorage.getItem(CONTACT_MESSAGES_STORAGE_KEY) || "[]",
      );
      const updated = Array.isArray(existing)
        ? [newMessage, ...existing]
        : [newMessage];
      localStorage.setItem(
        CONTACT_MESSAGES_STORAGE_KEY,
        JSON.stringify(updated),
      );
    } catch (err) {
      console.error("Failed to save contact message:", err);
    }

    setErrorMessage("");
    setStatusMessage(
      `Thanks, ${newMessage.name}! Your message has been sent. We will contact you within 24 hours.`,
    );
    setFormData({
      name: "",
      email: "",
      phone: "",
      message: "",
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 pt-12 pb-24">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-2.5 text-sm text-gray-500 mb-14"
      >
        <Link href="/" className="hover:text-black transition-colors">
          Home
        </Link>
        <span>/</span>
        <span className="text-black font-medium">Contact</span>
      </nav>

      {/* Main Two-Column Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left Info Card */}
        <aside className="lg:col-span-4 bg-white rounded-[4px] shadow-[0_1px_13px_rgba(0,0,0,0.05)] border border-gray-100 px-8 py-10 flex flex-col justify-between space-y-8">
          {/* Call To Us */}
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-[#DB4444] text-white flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <h2 className="text-base font-medium text-black">Call To Us</h2>
            </div>

            <p className="text-sm text-black leading-relaxed">
              We are available 24/7, 7 days a week.
            </p>
            <p className="text-sm text-black">Phone: +8801611112222</p>
          </div>

          <hr className="border-gray-300" />

          {/* Write To US */}
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-[#DB4444] text-white flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <h2 className="text-base font-medium text-black">Write To US</h2>
            </div>

            <p className="text-sm text-black leading-relaxed">
              Fill out our form and we will contact you within 24 hours.
            </p>
            <p className="text-sm text-black">Emails: customer@exclusive.com</p>
            <p className="text-sm text-black">Emails: support@exclusive.com</p>
          </div>
        </aside>

        {/* Right Contact Form Card */}
        <div className="lg:col-span-8 bg-white rounded-[4px] shadow-[0_1px_13px_rgba(0,0,0,0.05)] border border-gray-100 px-6 sm:px-8 py-10">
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

          <form onSubmit={handleSubmit} className="space-y-7">
            {/* Top 3 Inputs Row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label htmlFor="name" className="sr-only">
                  Your Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your Name *"
                  className="w-full h-12 bg-[#F5F5F5] rounded-[4px] px-4 text-sm text-black placeholder:text-gray-400 outline-none border border-transparent focus:border-gray-300 transition"
                />
              </div>

              <div>
                <label htmlFor="email" className="sr-only">
                  Your Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Your Email *"
                  className="w-full h-12 bg-[#F5F5F5] rounded-[4px] px-4 text-sm text-black placeholder:text-gray-400 outline-none border border-transparent focus:border-gray-300 transition"
                />
              </div>

              <div>
                <label htmlFor="phone" className="sr-only">
                  Your Phone
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Your Phone *"
                  className="w-full h-12 bg-[#F5F5F5] rounded-[4px] px-4 text-sm text-black placeholder:text-gray-400 outline-none border border-transparent focus:border-gray-300 transition"
                />
              </div>
            </div>

            {/* Message Textarea */}
            <div>
              <label htmlFor="message" className="sr-only">
                Your Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={8}
                value={formData.message}
                onChange={handleChange}
                placeholder="Your Massage"
                className="w-full bg-[#F5F5F5] rounded-[4px] p-4 text-sm text-black placeholder:text-gray-400 outline-none border border-transparent focus:border-gray-300 resize-y min-h-[200px] transition"
              />
            </div>

            {/* Submit Button */}
            <div className="flex justify-end">
              <button
                type="submit"
                className="h-13 px-11 rounded-[4px] bg-[#DB4444] text-white text-base font-medium hover:bg-[#c53939] hover:-translate-y-0.5 hover:shadow-md active:scale-95 transition-all duration-200 cursor-pointer"
              >
                Send Message
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}