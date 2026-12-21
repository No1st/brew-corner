"use client";

import { useState } from "react";
import ProductCard from "@/components/ProductCard";

const categoryLabels = {
  all: "ทั้งหมด",
  coffee: "กาแฟ",
  tea: "ชา",
  cocoa: "โกโก้",
  bakery: "เบเกอรี่",
};

export default function MenuBrowser({ products }) {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  // ดึงหมวดหมู่ทั้งหมดจากข้อมูลจริงอัตโนมัติ (เพิ่มหมวดใหม่ใน products.js แล้วปุ่มจะขึ้นเอง)
  const categories = ["all", ...new Set(products.map((item) => item.category))];

  const normalizedQuery = searchQuery.trim().toLowerCase();

  // กรองตามหมวดหมู่และคำค้นหา (รองรับทั้งชื่อเมนู คำอธิบาย และชื่อหมวดหมู่ไทย/อังกฤษ)
  const filteredProducts = products.filter((product) => {
    const matchCategory =
      selectedCategory === "all" || product.category === selectedCategory;

    const categoryThai = (categoryLabels[product.category] || "").toLowerCase();
    const matchSearch =
      normalizedQuery === "" ||
      product.name.toLowerCase().includes(normalizedQuery) ||
      product.description.toLowerCase().includes(normalizedQuery) ||
      product.category.toLowerCase().includes(normalizedQuery) ||
      categoryThai.includes(normalizedQuery);

    return matchCategory && matchSearch;
  });

  const getCategoryCount = (category) =>
    category === "all"
      ? products.length
      : products.filter((item) => item.category === category).length;

  const isFiltered = selectedCategory !== "all" || normalizedQuery !== "";

  const resetFilters = () => {
    setSelectedCategory("all");
    setSearchQuery("");
  };

  return (
    <>
      {/* หัวข้อส่วนเมนู + จำนวนรายการ */}
      <div className="mb-6 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold tracking-widest text-brand-600 uppercase">
            Our Menu
          </p>
          <h2 className="mt-1 text-3xl font-bold tracking-tight text-brand-900">
            เมนูแนะนำ
          </h2>
        </div>

        <span className="rounded-full border border-brand-100 bg-white px-3.5 py-1 text-xs font-medium text-stone-600 shadow-xs">
          {isFiltered
            ? `พบ ${filteredProducts.length} จาก ${products.length} รายการ`
            : `ทั้งหมด ${products.length} รายการ`}
        </span>
      </div>

      {/* แถบค้นหา + ปุ่มเลือกหมวดหมู่ */}
      <div className="mb-8 flex flex-col gap-4 rounded-2xl border border-brand-100 bg-white p-4 shadow-xs lg:flex-row lg:items-center lg:justify-between">
        {/* ช่องค้นหา */}
        <div className="relative w-full lg:max-w-xs">
          <svg
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-stone-400"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>

          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="ค้นหาเมนู เช่น Latte, ชา..."
            aria-label="ค้นหาเมนู"
            className="w-full rounded-xl border border-brand-100 bg-brand-50/70 py-2.5 pr-9 pl-10 text-sm text-brand-900 placeholder:text-stone-400 transition-colors focus:border-brand-600 focus:bg-white focus:ring-2 focus:ring-brand-600/20 focus:outline-none"
          />

          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="ล้างคำค้นหา"
              className="absolute top-1/2 right-2.5 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full text-stone-400 transition-colors hover:bg-brand-100 hover:text-brand-900"
            >
              ×
            </button>
          )}
        </div>

        {/* ปุ่มแท็บแยกหมวดหมู่ */}
        <div
          className="flex flex-wrap items-center gap-2"
          role="group"
          aria-label="กรองตามหมวดหมู่"
        >
          {categories.map((category) => {
            const isActive = selectedCategory === category;
            const label = categoryLabels[category] || category;

            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                aria-pressed={isActive}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium capitalize transition-all ${
                  isActive
                    ? "bg-brand-900 text-brand-50 shadow-sm"
                    : "border border-brand-100 bg-brand-50/60 text-stone-600 hover:border-brand-600/30 hover:bg-brand-100/70 hover:text-brand-900"
                }`}
              >
                <span>{label}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-xs leading-none ${
                    isActive
                      ? "bg-white/20 text-brand-50"
                      : "bg-white text-stone-500"
                  }`}
                >
                  {getCategoryCount(category)}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* รายการการ์ดเมนู หรือหน้าว่างกรณีค้นหาไม่พบ */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              name={product.name}
              description={product.description}
              price={product.price}
              category={product.category}
              inStock={product.inStock}
              calories={product.calories}
              emoji={product.emoji}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-brand-600/30 bg-white/70 px-6 py-14 text-center">
          <p className="text-3xl" aria-hidden="true">
            ☕
          </p>
          <p className="mt-3 text-base font-semibold text-brand-900">
            ไม่พบเมนูที่ตรงกับเงื่อนไข
          </p>
          <p className="mt-1 text-sm text-stone-500">
            ลองเปลี่ยนคำค้นหา หรือเลือกดูเมนูจากหมวดหมู่อื่น
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 rounded-full bg-brand-600 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-brand-700"
          >
            แสดงเมนูทั้งหมด
          </button>
        </div>
      )}
    </>
  );
}
