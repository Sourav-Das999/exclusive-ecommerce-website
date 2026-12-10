"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import ProductCard from "./component/ProductCard";
import { allProducts } from "../data/products";
import {
  ChevronRight,
  ArrowLeft,
  ArrowRight,
  Smartphone,
  Monitor,
  Watch,
  Camera,
  Headphones,
  Gamepad2,
  Truck,
  Headset,
  ShieldCheck,
} from "lucide-react";

const categoriesSidebar = [
  {
    name: "Woman's Fashion",
    hasSub: true,
    subItems: ["Dresses", "Tops & Tees", "Shoes", "Bags & Accessories"],
  },
  {
    name: "Men's Fashion",
    hasSub: true,
    subItems: ["Shirts", "T-Shirts", "Jackets", "Sneakers"],
  },
  { name: "Electronics", hasSub: false },
  { name: "Home & Lifestyle", hasSub: false },
  { name: "Medicine", hasSub: false },
  { name: "Sports & Outdoor", hasSub: false },
  { name: "Baby's & Toys", hasSub: false },
  { name: "Groceries & Pets", hasSub: false },
  { name: "Health & Beauty", hasSub: false },
];

const flashSalesProducts = allProducts.slice(0, 6);
const bestSellingProducts = allProducts.slice(4, 8);
const exploreProducts = allProducts.slice(8, 14);

const browseCategories = [
  { name: "Phones", icon: Smartphone, active: false },
  { name: "Computers", icon: Monitor, active: false },
  { name: "SmartWatch", icon: Watch, active: false },
  { name: "Camera", icon: Camera, active: true },
  { name: "HeadPhones", icon: Headphones, active: false },
  { name: "Gaming", icon: Gamepad2, active: false },
  { name: "Electronics", icon: Monitor, active: false },
  { name: "Sports & Outdoor", icon: Gamepad2, active: false },
];

const newArrivalItems = [
  {
    id: 1,
    title: "PlayStation 5",
    desc: "Black and White version of the PS5 coming out on sale.",
    image: "/images/banners/ps5.png",
    link: "/products",
    variant: "large",
  },
  {
    id: 2,
    title: "Women's Collections",
    desc: "Featured woman collections that give you another vibe.",
    image: "/images/banners/womens-collection.png",
    link: "/products",
    variant: "wide",
  },
  {
    id: 3,
    title: "Speakers",
    desc: "Amazon wireless speakers",
    image: "/images/banners/speakers.png",
    link: "/products",
    variant: "small",
  },
  {
    id: 4,
    title: "Perfume",
    desc: "GUCCI INTENSE OUD EDP",
    image: "/images/banners/perfume.png",
    link: "/products",
    variant: "small",
  },
];

function SectionArrowBar({ onPrev, onNext, prevLabel, nextLabel }) {
  return (
    <div className="flex items-center justify-between w-full sm:w-auto gap-3 shrink-0 relative z-10">
      <button
        type="button"
        onClick={onPrev}
        aria-label={prevLabel}
        className="w-10 h-10 rounded-full bg-[#F5F5F5] border border-gray-200 flex items-center justify-center text-black hover:bg-[#DB4444] hover:text-white hover:border-[#DB4444] hover:-translate-y-0.5 hover:shadow-sm active:scale-95 transition-all duration-200 cursor-pointer touch-manipulation"
      >
        <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5 pointer-events-none" />
      </button>
      <button
        type="button"
        onClick={onNext}
        aria-label={nextLabel}
        className="w-10 h-10 rounded-full bg-[#F5F5F5] border border-gray-200 flex items-center justify-center text-black hover:bg-[#DB4444] hover:text-white hover:border-[#DB4444] hover:-translate-y-0.5 hover:shadow-sm active:scale-95 transition-all duration-200 cursor-pointer touch-manipulation"
      >
        <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 pointer-events-none" />
      </button>
    </div>
  );
}

export default function HomePage() {
  const [flashOffset, setFlashOffset] = useState(0);
  const [categoryOffset, setCategoryOffset] = useState(0);
  const [exploreOffset, setExploreOffset] = useState(0);
  const [colsCount, setColsCount] = useState(4);
  const [catColsCount, setCatColsCount] = useState(6);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [openCategorySub, setOpenCategorySub] = useState(null);

  useEffect(() => {
    const updateCounts = () => {
      if (window.innerWidth < 640) {
        setColsCount(1);
        setCatColsCount(2);
      } else if (window.innerWidth < 1024) {
        setColsCount(2);
        setCatColsCount(3);
      } else {
        setColsCount(4);
        setCatColsCount(6);
      }
    };

    updateCounts();
    window.addEventListener("resize", updateCounts);
    return () => window.removeEventListener("resize", updateCounts);
  }, []);

  const getVisibleSlice = (list, offset, count) => {
    if (list.length <= count) return list;
    const result = [];
    for (let i = 0; i < count; i++) {
      result.push(list[(offset + i) % list.length]);
    }
    return result;
  };

  const handleNext = (setter, length) => {
    if (length <= 1) return;
    setter((prev) => (prev + 1) % length);
  };

  const handlePrev = (setter, length) => {
    if (length <= 1) return;
    setter((prev) => (prev - 1 + length) % length);
  };

  const visibleFlashProducts = getVisibleSlice(
    flashSalesProducts,
    flashOffset,
    colsCount,
  );
  const visibleCategories = getVisibleSlice(
    browseCategories,
    categoryOffset,
    catColsCount,
  );
  const visibleExploreProducts = getVisibleSlice(
    exploreProducts,
    exploreOffset,
    colsCount,
  );

  return (
    <div className="max-w-7xl mx-auto px-4">
      {/* 1. HERO SECTION (Left Category Sidebar + Right Banner) */}
      <section className="flex flex-col md:flex-row gap-8 mb-24">
        {/* Left Sidebar */}
        <aside
          onMouseLeave={() => setOpenCategorySub(null)}
          className="relative w-full md:w-60 border-b md:border-b-0 md:border-r border-gray-200 pt-6 md:pt-8 pb-4 md:pr-4"
        >
          {/* Mobile Category Toggle */}
          <div className="flex items-center justify-between md:hidden mb-3">
            <button
              type="button"
              onClick={() => setIsSidebarOpen((prev) => !prev)}
              className="flex items-center gap-2 border border-gray-300 rounded px-4 py-2 text-sm font-medium text-black bg-white hover:border-[#DB4444] hover:text-[#DB4444] active:scale-95 transition-all duration-200 cursor-pointer"
            >
              <span>{isSidebarOpen ? "Hide Categories" : "Categories"}</span>
              <ChevronRight
                className={`w-4 h-4 transition-transform duration-200 ${
                  isSidebarOpen ? "rotate-90" : ""
                }`}
              />
            </button>
          </div>

          <ul
            className={`${
              isSidebarOpen ? "block" : "hidden"
            } md:block space-y-3.5 text-base text-black`}
          >
            {categoriesSidebar.map((item, idx) => (
              <li
                key={idx}
                onMouseEnter={() =>
                  setOpenCategorySub(item.hasSub ? item.name : null)
                }
                className="relative"
              >
                <div className="flex items-center justify-between">
                  <Link
                    href={`/products?category=${encodeURIComponent(item.name)}`}
                    onClick={() => {
                      setIsSidebarOpen(false);
                      setOpenCategorySub(null);
                    }}
                    className="group flex-1 flex items-center justify-between hover:text-[#DB4444] hover:translate-x-1 transition-all duration-200"
                  >
                    <span>{item.name}</span>
                  </Link>

                  {item.hasSub && (
                    <button
                      type="button"
                      aria-label={`Toggle ${item.name} subcategories`}
                      onClick={() =>
                        setOpenCategorySub((prev) =>
                          prev === item.name ? null : item.name,
                        )
                      }
                      className="p-1 text-black hover:text-[#DB4444] transition cursor-pointer"
                    >
                      <ChevronRight
                        className={`w-4 h-4 transition-transform duration-200 ${
                          openCategorySub === item.name
                            ? "rotate-90 text-[#DB4444]"
                            : ""
                        }`}
                      />
                    </button>
                  )}
                </div>

                {item.hasSub && openCategorySub === item.name && (
                  <div className="mt-2 ml-3 md:ml-0 md:mt-0 md:absolute md:left-full md:top-0 md:w-52 bg-white border border-gray-200 rounded shadow-lg py-2.5 px-3 z-40">
                    <ul className="space-y-2 text-sm text-black">
                      {item.subItems.map((sub) => (
                        <li key={sub}>
                          <Link
                            href={`/products?category=${encodeURIComponent(
                              item.name,
                            )}&search=${encodeURIComponent(sub)}`}
                            onClick={() => {
                              setOpenCategorySub(null);
                              setIsSidebarOpen(false);
                            }}
                            className="block py-1 px-2 rounded hover:bg-[#F5F5F5] hover:text-[#DB4444] hover:translate-x-0.5 transition-all duration-150"
                          >
                            {sub}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </aside>

        {/* Right Hero Banner */}
        <div className="flex-1 pt-8">
          <div className="group bg-black text-white px-8 sm:px-14 py-10 flex flex-col sm:flex-row items-center justify-between relative min-h-[340px] overflow-hidden">
            <div className="space-y-5 max-w-xs z-10">
              <div className="flex items-center gap-4">
                <img
                  src="/images/banners/apple-logo.png"
                  alt="Apple"
                  className="w-8 h-9 object-contain transition-transform duration-300 group-hover:scale-110"
                />
                <span className="text-sm text-gray-200">iPhone 14 Series</span>
              </div>
              <h1 className="text-3xl sm:text-5xl font-semibold leading-tight">
                Up to 10%
                <br /> off Voucher
              </h1>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 border-b border-white pb-1 text-base font-medium hover:text-[#DB4444] hover:border-[#DB4444] transition-all duration-200"
              >
                <span>Shop Now</span>
                <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1.5" />
              </Link>
            </div>

            <img
              src="/images/banners/hero-iphone.png"
              alt="iPhone 14"
              className="w-72 sm:w-96 object-contain mt-6 sm:mt-0 transition-transform duration-500 ease-out group-hover:scale-105"
            />
          </div>
        </div>
      </section>

      {/* 2. FLASH SALES */}
      <section className="pb-16 border-b border-gray-200 mb-16">
        <div className="flex items-center gap-3 mb-4">
          <span className="w-5 h-9 bg-[#DB4444] rounded-sm" />
          <span className="text-[#DB4444] font-semibold text-base">
            Today&apos;s
          </span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-8">
          <div className="flex flex-wrap items-end gap-8 sm:gap-12">
            <h2 className="text-3xl sm:text-4xl font-semibold">Flash Sales</h2>
            {/* Countdown */}
            <div className="flex items-center gap-3 text-black">
              <div>
                <p className="text-xs font-medium">Days</p>
                <p className="text-2xl sm:text-3xl font-bold">03</p>
              </div>
              <span className="text-[#DB4444] text-2xl font-bold">:</span>
              <div>
                <p className="text-xs font-medium">Hours</p>
                <p className="text-2xl sm:text-3xl font-bold">23</p>
              </div>
              <span className="text-[#DB4444] text-2xl font-bold">:</span>
              <div>
                <p className="text-xs font-medium">Minutes</p>
                <p className="text-2xl sm:text-3xl font-bold">19</p>
              </div>
              <span className="text-[#DB4444] text-2xl font-bold">:</span>
              <div>
                <p className="text-xs font-medium">Seconds</p>
                <p className="text-2xl sm:text-3xl font-bold">56</p>
              </div>
            </div>
          </div>

          <SectionArrowBar
            prevLabel="Previous flash sales"
            nextLabel="Next flash sales"
            onPrev={() => handlePrev(setFlashOffset, flashSalesProducts.length)}
            onNext={() => handleNext(setFlashOffset, flashSalesProducts.length)}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
          {visibleFlashProducts.map((product) => (
            <ProductCard
              key={`${product.id}-${flashOffset}`}
              product={product}
            />
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/products"
            className="inline-block bg-[#DB4444] text-white px-10 py-3.5 rounded text-base font-medium hover:bg-[#c53939] hover:-translate-y-0.5 hover:shadow-md active:scale-95 transition-all duration-200"
          >
            View All Products
          </Link>
        </div>
      </section>

      {/* 3. BROWSE BY CATEGORY */}
      <section className="pb-16 border-b border-gray-200 mb-16">
        <div className="flex items-center gap-3 mb-4">
          <span className="w-5 h-9 bg-[#DB4444] rounded-sm" />
          <span className="text-[#DB4444] font-semibold text-base">
            Categories
          </span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
          <h2 className="text-3xl sm:text-4xl font-semibold">
            Browse By Category
          </h2>
          <SectionArrowBar
            prevLabel="Previous categories"
            nextLabel="Next categories"
            onPrev={() =>
              handlePrev(setCategoryOffset, browseCategories.length)
            }
            onNext={() =>
              handleNext(setCategoryOffset, browseCategories.length)
            }
          />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
          {visibleCategories.map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <Link
                key={`${cat.name}-${categoryOffset}-${idx}`}
                href={`/products?category=${encodeURIComponent(cat.name)}`}
                className="group border rounded h-36 flex flex-col items-center justify-center gap-3 transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-md active:scale-95 border-gray-300 text-black hover:bg-[#DB4444] hover:text-white hover:border-[#DB4444]"
              >
                <Icon className="w-10 h-10 stroke-[1.5] transition-transform duration-300 group-hover:scale-110" />
                <span className="text-base transition-transform duration-300 group-hover:translate-y-0.5">
                  {cat.name}
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 4. BEST SELLING PRODUCTS */}
      <section className="mb-24">
        <div className="flex items-center gap-3 mb-4">
          <span className="w-5 h-9 bg-[#DB4444] rounded-sm" />
          <span className="text-[#DB4444] font-semibold text-base">
            This Month
          </span>
        </div>

        <div className="flex items-center justify-between mb-10">
          <h2 className="text-3xl sm:text-4xl font-semibold">
            Best Selling Products
          </h2>
          <Link
            href="/products"
            className="bg-[#DB4444] text-white px-8 py-3 rounded text-base font-medium hover:bg-[#c53939] hover:-translate-y-0.5 hover:shadow-md active:scale-95 transition-all duration-200"
          >
            View All
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
          {bestSellingProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 5. MUSIC EXPERIENCE PROMO BANNER */}
      <section className="group bg-black text-white px-8 sm:px-14 py-14 mb-24 flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-10 overflow-hidden">
        <div className="contents lg:flex lg:flex-col lg:space-y-6 max-w-md">
          <div className="order-1 lg:order-none space-y-6 w-full">
            <span className="text-[#00FF66] font-semibold text-base block">
              Categories
            </span>
            <h2 className="text-3xl sm:text-5xl font-semibold leading-tight">
              Enhance Your Music Experience
            </h2>
            <div className="flex items-center justify-between sm:justify-start gap-3 sm:gap-4">
              {[
                { val: "23", label: "Hours" },
                { val: "05", label: "Days" },
                { val: "59", label: "Minutes" },
                { val: "35", label: "Seconds" },
              ].map((t, i) => (
                <div
                  key={i}
                  className="w-15 h-15 sm:w-16 sm:h-16 rounded-full bg-white text-black flex flex-col items-center justify-center transition-transform duration-300 hover:scale-105"
                >
                  <span className="font-bold text-sm leading-none">
                    {t.val}
                  </span>
                  <span className="text-[11px]">{t.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="order-3 lg:order-none w-full pt-2 lg:pt-0">
            <Link
              href="/products"
              className="inline-block bg-[#00FF66] text-white font-medium px-10 py-3.5 rounded hover:opacity-90 hover:-translate-y-0.5 hover:shadow-md active:scale-95 transition-all duration-200"
            >
              Buy Now!
            </Link>
          </div>
        </div>

        <img
          src="/images/banners/jbl-speaker.png"
          alt="JBL Speaker"
          className="order-2 lg:order-none w-full max-w-lg object-contain drop-shadow-[0_0_60px_rgba(255,255,255,0.2)] transition-transform duration-500 ease-out group-hover:scale-105"
        />
      </section>

      {/* 6. EXPLORE OUR PRODUCTS */}
      <section className="mb-24">
        <div className="flex items-center gap-3 mb-4">
          <span className="w-5 h-9 bg-[#DB4444] rounded-sm" />
          <span className="text-[#DB4444] font-semibold text-base">
            Our Products
          </span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
          <h2 className="text-3xl sm:text-4xl font-semibold">
            Explore Our Products
          </h2>
          <SectionArrowBar
            prevLabel="Previous products"
            nextLabel="Next products"
            onPrev={() => handlePrev(setExploreOffset, exploreProducts.length)}
            onNext={() => handleNext(setExploreOffset, exploreProducts.length)}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
          {visibleExploreProducts.map((product) => (
            <ProductCard
              key={`${product.id}-${exploreOffset}`}
              product={product}
            />
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/products"
            className="inline-block bg-[#DB4444] text-white px-10 py-3.5 rounded text-base font-medium hover:bg-[#c53939] hover:-translate-y-0.5 hover:shadow-md active:scale-95 transition-all duration-200"
          >
            View All Products
          </Link>
        </div>
      </section>

      {/* 7. NEW ARRIVAL */}
      <section className="mb-24">
        <div className="flex items-center gap-3 mb-4">
          <span className="w-5 h-9 bg-[#DB4444] rounded-sm" />
          <span className="text-[#DB4444] font-semibold text-base">
            Featured
          </span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-semibold mb-10">
          New Arrival
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
          {/* Left Big Card */}
          {newArrivalItems
            .filter((item) => item.variant === "large")
            .map((item) => (
              <div
                key={item.id}
                className="group bg-black text-white rounded relative p-8 flex items-end min-h-[520px] overflow-hidden transition-all duration-300 hover:shadow-xl"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="absolute bottom-0 left-1/2 -translate-x-1/2 max-h-[460px] object-contain transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div className="relative z-10 max-w-xs space-y-3 transition-transform duration-300 ease-out group-hover:-translate-y-1">
                  <h3 className="text-2xl font-semibold">{item.title}</h3>
                  <p className="text-sm text-gray-300">{item.desc}</p>
                  <Link
                    href={item.link}
                    className="inline-block border-b border-white pb-0.5 font-medium transition-all duration-200 hover:text-[#DB4444] hover:border-[#DB4444] hover:translate-x-0.5"
                  >
                    Shop Now
                  </Link>
                </div>
              </div>
            ))}

          {/* Right Grid */}
          <div className="grid grid-rows-2 gap-7">
            {/* Top Wide Card */}
            {newArrivalItems
              .filter((item) => item.variant === "wide")
              .map((item) => (
                <div
                  key={item.id}
                  className="group bg-[#0D0D0D] text-white rounded relative p-7 flex items-end min-h-[245px] overflow-hidden transition-all duration-300 hover:shadow-xl"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="absolute right-0 bottom-0 h-full object-contain transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div className="relative z-10 max-w-xs space-y-2.5 transition-transform duration-300 ease-out group-hover:-translate-y-1">
                    <h3 className="text-2xl font-semibold">{item.title}</h3>
                    <p className="text-sm text-gray-300">{item.desc}</p>
                    <Link
                      href={item.link}
                      className="inline-block border-b border-white pb-0.5 font-medium transition-all duration-200 hover:text-[#DB4444] hover:border-[#DB4444] hover:translate-x-0.5"
                    >
                      Shop Now
                    </Link>
                  </div>
                </div>
              ))}

            {/* Bottom Two Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
              {newArrivalItems
                .filter((item) => item.variant === "small")
                .map((item) => (
                  <div
                    key={item.id}
                    className="group bg-black text-white rounded relative p-6 flex items-end min-h-[245px] overflow-hidden transition-all duration-300 hover:shadow-xl"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="absolute inset-0 m-auto max-h-44 object-contain transition-transform duration-500 ease-out group-hover:scale-110"
                    />
                    <div className="relative z-10 space-y-1.5 transition-transform duration-300 ease-out group-hover:-translate-y-1">
                      <h3 className="text-xl font-semibold">{item.title}</h3>
                      <p className="text-xs text-gray-300">{item.desc}</p>
                      <Link
                        href={item.link}
                        className="inline-block border-b border-white pb-0.5 text-sm font-medium transition-all duration-200 hover:text-[#DB4444] hover:border-[#DB4444] hover:translate-x-0.5"
                      >
                        Shop Now
                      </Link>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. SERVICE FEATURES */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center py-8">
        <div className="group flex flex-col items-center space-y-3">
          <div className="w-16 h-16 rounded-full bg-gray-300 flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:bg-gray-200">
            <div className="w-11 h-11 rounded-full bg-black text-white flex items-center justify-center transition-colors duration-300 group-hover:bg-[#DB4444]">
              <Truck className="w-6 h-6" />
            </div>
          </div>
          <h4 className="text-lg font-bold transition-colors duration-200 group-hover:text-[#DB4444]">
            FREE AND FAST DELIVERY
          </h4>
          <p className="text-sm text-gray-600">
            Free delivery for all orders over $140
          </p>
        </div>

        <div className="group flex flex-col items-center space-y-3">
          <div className="w-16 h-16 rounded-full bg-gray-300 flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:bg-gray-200">
            <div className="w-11 h-11 rounded-full bg-black text-white flex items-center justify-center transition-colors duration-300 group-hover:bg-[#DB4444]">
              <Headset className="w-6 h-6" />
            </div>
          </div>
          <h4 className="text-lg font-bold transition-colors duration-200 group-hover:text-[#DB4444]">
            24/7 CUSTOMER SERVICE
          </h4>
          <p className="text-sm text-gray-600">
            Friendly 24/7 customer support
          </p>
        </div>

        <div className="group flex flex-col items-center space-y-3">
          <div className="w-16 h-16 rounded-full bg-gray-300 flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:bg-gray-200">
            <div className="w-11 h-11 rounded-full bg-black text-white flex items-center justify-center transition-colors duration-300 group-hover:bg-[#DB4444]">
              <ShieldCheck className="w-6 h-6" />
            </div>
          </div>
          <h4 className="text-lg font-bold transition-colors duration-200 group-hover:text-[#DB4444]">
            MONEY BACK GUARANTEE
          </h4>
          <p className="text-sm text-gray-600">
            We return money within 30 days
          </p>
        </div>
      </section>
    </div>
  );
}