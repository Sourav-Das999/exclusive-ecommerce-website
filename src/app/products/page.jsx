"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import ProductCard from "../component/ProductCard";
import { allProducts } from "../../data/products";

const categories = [
  "All",
  "Woman's Fashion",
  "Men's Fashion",
  "Electronics",
  "Home & Lifestyle",
  "Medicine",
  "Sports & Outdoor",
  "Baby's & Toys",
  "Groceries & Pets",
  "Health & Beauty",
  "Phones",
  "Computers",
  "SmartWatch",
  "Camera",
  "HeadPhones",
  "Gaming",
];

const colors = [
  { name: "All", label: "All Colors", dot: "bg-gray-700" },
  { name: "black", label: "Color 1", dot: "bg-black" },
  { name: "red", label: "Color 2", dot: "bg-[#DB4444]" },
  { name: "green", label: "Color 3", dot: "bg-emerald-500" },
];

function ProductsContent() {
  const searchParams = useSearchParams();
  const categoryFromUrl = searchParams.get("category");
  const searchFromUrl = searchParams.get("search") || "";

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedColor, setSelectedColor] = useState("All");
  const [searchQuery, setSearchQuery] = useState(searchFromUrl);
  const [perPage, setPerPage] = useState(6);
  const [currentPage, setCurrentPage] = useState(1);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  useEffect(() => {
    if (categoryFromUrl) {
      const matched = categories.find(
        (c) => c.toLowerCase() === categoryFromUrl.toLowerCase(),
      );
      setSelectedCategory(matched || "All");
      setCurrentPage(1);
    } else {
      setSelectedCategory("All");
    }
  }, [categoryFromUrl]);

  useEffect(() => {
    setSearchQuery(searchFromUrl);
    setCurrentPage(1);
  }, [searchFromUrl]);

  const trimmedSearch = searchQuery.trim().toLowerCase();

  const filteredProducts = allProducts.filter((product) => {
    const categoryMatch =
      selectedCategory === "All" ||
      product.category.toLowerCase() === selectedCategory.toLowerCase();
    const colorMatch =
      selectedColor === "All" || product.color === selectedColor;
    const searchMatch =
      !trimmedSearch ||
      product.title.toLowerCase().includes(trimmedSearch) ||
      product.category.toLowerCase().includes(trimmedSearch);
    return categoryMatch && colorMatch && searchMatch;
  });

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / perPage));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * perPage;
  const visibleProducts = filteredProducts.slice(
    startIndex,
    startIndex + perPage,
  );

  return (
    <div className="max-w-7xl mx-auto px-4 pt-10 pb-16">
      <div className="flex items-center gap-2 text-sm text-gray-500 mb-10">
        <Link
          href="/"
          className="hover:text-black hover:translate-x-0.5 transition-all duration-200"
        >
          Home
        </Link>
        <span>/</span>
        <span className="text-black font-medium">
          {selectedCategory === "All" ? "Shop" : selectedCategory}
        </span>
        {trimmedSearch && (
          <>
            <span>/</span>
            <span className="text-[#DB4444] font-medium">
              &ldquo;{searchQuery.trim()}&rdquo;
            </span>
          </>
        )}
      </div>

      <div className="flex flex-col lg:flex-row gap-10">
        <div className="flex items-center justify-between lg:hidden mb-2">
          <button
            type="button"
            onClick={() => setIsFilterOpen((prev) => !prev)}
            className="flex items-center gap-2 border border-gray-300 rounded px-4 py-2 text-sm font-medium text-black bg-white hover:border-[#DB4444] hover:text-[#DB4444] active:scale-95 transition-all duration-200 cursor-pointer"
          >
            <span>{isFilterOpen ? "Hide Filters" : "Show Filters"}</span>
            {(selectedCategory !== "All" ||
              selectedColor !== "All" ||
              trimmedSearch) && (
              <span className="w-2 h-2 rounded-full bg-[#DB4444]" />
            )}
          </button>

          {(selectedCategory !== "All" ||
            selectedColor !== "All" ||
            trimmedSearch) && (
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("All");
                setSelectedColor("All");
                setSearchQuery("");
                setCurrentPage(1);
              }}
              className="text-xs font-medium text-[#DB4444] hover:underline transition cursor-pointer"
            >
              Clear All
            </button>
          )}
        </div>

        <aside
          className={`${
            isFilterOpen ? "block" : "hidden"
          } lg:block w-full lg:w-60 shrink-0 space-y-8 border-b lg:border-b-0 border-gray-200 pb-6 lg:pb-0`}
        >
          <div>
            <h2 className="text-lg font-bold text-black mb-4">
              Shop by Category
            </h2>
            <ul className="space-y-3 text-sm">
              {categories.map((cat) => (
                <li key={cat}>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCategory(cat);
                      setCurrentPage(1);
                      setIsFilterOpen(false);
                    }}
                    className={`group w-full text-left hover:translate-x-1 transition-all duration-200 cursor-pointer ${
                      selectedCategory === cat
                        ? "text-[#DB4444] font-semibold translate-x-1"
                        : "text-black hover:text-[#DB4444]"
                    }`}
                  >
                    {cat === "All" ? "All Products" : cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-lg font-bold text-black mb-4">Shop by Color</h2>
            <ul className="space-y-3 text-sm">
              {colors.map((c) => (
                <li key={c.name}>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedColor(c.name);
                      setCurrentPage(1);
                      setIsFilterOpen(false);
                    }}
                    className={`group flex items-center gap-2.5 w-full text-left hover:translate-x-1 transition-all duration-200 cursor-pointer ${
                      selectedColor === c.name
                        ? "text-[#DB4444] font-semibold translate-x-1"
                        : "text-black hover:text-[#DB4444]"
                    }`}
                  >
                    <span
                      className={`w-3 h-3 rounded-full ${c.dot} transition-transform duration-200 group-hover:scale-125`}
                    />
                    <span>{c.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        <div className="flex-1">
          <div className="flex items-center justify-end gap-3 mb-7">
            <label htmlFor="showCount" className="text-sm text-gray-600">
              Show :
            </label>
            <select
              id="showCount"
              value={perPage}
              onChange={(e) => {
                setPerPage(Number(e.target.value));
                setCurrentPage(1);
              }}
              className="border border-gray-300 rounded px-3 py-1.5 text-sm text-black bg-white hover:border-black outline-none transition cursor-pointer"
            >
              <option value={6}>6</option>
              <option value={9}>9</option>
              <option value={12}>12</option>
            </select>
          </div>

          {visibleProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-7">
              {visibleProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="border border-gray-200 rounded py-16 text-center space-y-3">
              <p className="text-base font-medium text-black">
                No products found for this filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("All");
                  setSelectedColor("All");
                  setSearchQuery("");
                  setCurrentPage(1);
                }}
                className="bg-[#DB4444] text-white px-6 py-2.5 rounded text-sm font-medium hover:bg-[#c53939] hover:-translate-y-0.5 active:scale-95 transition-all duration-200 cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          )}

          <div className="flex items-center justify-center gap-2 mt-14">
            {Array.from({ length: totalPages }, (_, index) => index + 1).map(
              (pageNum) => (
                <button
                  key={pageNum}
                  type="button"
                  onClick={() => setCurrentPage(pageNum)}
                  className={`w-9 h-9 rounded text-sm font-medium hover:-translate-y-0.5 active:scale-95 transition-all duration-200 cursor-pointer ${
                    safePage === pageNum
                      ? "bg-[#DB4444] text-white"
                      : "bg-[#F5F5F5] text-black hover:bg-gray-200"
                  }`}
                >
                  {pageNum}
                </button>
              ),
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-4 py-16 text-center text-sm text-gray-500">
          Loading products...
        </div>
      }
    >
      <ProductsContent />
    </Suspense>
  );
}
