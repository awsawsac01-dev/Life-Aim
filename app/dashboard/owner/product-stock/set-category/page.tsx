"use client";

import { DashboardSidebar } from "@/components/DashboardSidebar";

export default function Page() {
  const categories = [
    {
      name: "Health Care",
      code: "1",
      products: "124 Products",
    },
    {
      name: "Bio - Magnetic",
      code: "2",
      products: "82 Products",
    },
    {
      name: "Jewellery",
      code: "4",
      products: "44 Products",
    },
    {
      name: "Personal Care",
      code: "5",
      products: "95 Products",
    },
    {
      name: "FMCG",
      code: "6",
      products: "210 Products",
    },
  ];

  return (
    <div className="flex min-h-screen bg-[#f4f5f7]">
      <DashboardSidebar role="owner" />

      <div className="flex-1 overflow-hidden mt-5">
        <div className="p-4 md:p-6">
          {/* HEADER */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-[#111827]">
                Set Category
              </h1>

              <p className="text-sm text-gray-500 mt-1">
                Manage MLM product categories and collections
              </p>
            </div>
          </div>

          {/* TOP SECTION */}
          <div className="bg-white border border-black/5 rounded-2xl overflow-hidden shadow-sm mb-6">
            <div className="grid grid-cols-1 xl:grid-cols-[0.9fr_1.1fr] gap-6 p-5">
              {/* LEFT */}
              <div className="rounded-2xl border-2 border-dashed border-black bg-transparent p-6 flex flex-col justify-between min-h-[280px]">
                <div>
                  <p className="text-sm text-black/60">
                    MLM Product Categories
                  </p>

                  <h2 className="text-3xl font-bold text-black mt-5 leading-tight">
                    Product
                    <br />
                    Categories
                  </h2>

                  <p className="text-sm text-gray-600 mt-5 leading-6 max-w-[420px]">
                    Create and manage product categories for organizing MLM
                    inventory and collections efficiently.
                  </p>
                </div>

                <div className="mt-8">
                  <div className="inline-flex items-center gap-2 rounded-full border-2 border-dashed border-black px-4 py-2 text-sm text-black font-medium">
                    ● Smart Category Control
                  </div>
                </div>
              </div>

              {/* RIGHT */}
              <div className="flex flex-col gap-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {/* CATEGORY NAME */}
                  <div>
                    <label className="text-sm font-medium text-[#111827] block mb-2">
                      Category Name
                    </label>

                    <input
                      placeholder="Enter Category Name"
                      className="w-full h-11 rounded-xl border border-black/10 bg-white px-4 text-sm text-black placeholder:text-gray-500 outline-none focus:border-black"
                    />
                  </div>

                  {/* CATEGORY CODE */}
                  <div>
                    <label className="text-sm font-medium text-[#111827] block mb-2">
                      Category Code
                    </label>

                    <input
                      placeholder="Enter Category Code"
                      className="w-full h-11 rounded-xl border border-black/10 bg-white px-4 text-sm text-black placeholder:text-gray-500 outline-none focus:border-black"
                    />
                  </div>
                </div>

                {/* PREVIEW */}
                <div className="rounded-2xl border border-black/10 bg-[#fafafa] p-5">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-xl border-2 border-dashed border-black flex items-center justify-center text-black text-lg font-semibold">
                        HC
                      </div>

                      <div>
                        <h3 className="text-sm font-semibold text-[#111827]">
                          Health Care
                        </h3>

                        <p className="text-xs text-gray-500 mt-1">
                          Category Preview
                        </p>
                      </div>
                    </div>

                    <div className="hidden sm:flex items-center justify-center h-10 px-4 rounded-lg border border-black/10 bg-white text-sm font-medium text-black">
                      CODE : 01
                    </div>
                  </div>
                </div>

                {/* BUTTON */}
                <button className="h-11 rounded-xl bg-black text-white text-sm font-medium hover:opacity-90 transition-all">
                  Add Category
                </button>
              </div>
            </div>
          </div>

          {/* TABLE */}
          <div className="bg-white border border-black/5 rounded-2xl overflow-hidden shadow-sm">
            {/* TABLE TOP */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 p-5 border-b border-black/5">
              <div>
                <h2 className="text-xl font-semibold text-[#111827]">
                  Category List
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  Active MLM product categories
                </p>
              </div>

              <button className="h-10 px-5 rounded-xl bg-black text-white text-sm font-medium hover:opacity-90 transition-all">
                Manage Categories
              </button>
            </div>

            {/* DESKTOP HEADER */}
            <div className="hidden xl:grid grid-cols-[70px_1.5fr_220px_220px_140px] gap-4 px-6 py-4 bg-[#fafafa] border-b border-black/5 text-xs font-semibold uppercase tracking-wide text-gray-400">
              <div>No</div>
              <div>Category</div>
              <div>Code</div>
              <div>Products</div>
              <div>Action</div>
            </div>

            {/* ROWS */}
            <div className="divide-y divide-black/5">
              {categories.map((item, index) => (
                <div
                  key={index}
                  className="px-4 md:px-6 py-5 hover:bg-[#fafafa] transition-all"
                >
                  {/* DESKTOP */}
                  <div className="hidden xl:grid grid-cols-[70px_1.5fr_220px_220px_140px] gap-4 items-center">
                    {/* NUMBER */}
                    <div>
                      <div className="w-10 h-10 rounded-lg border-2 border-dashed text-black border-black flex items-center justify-center text-sm font-semibold">
                        {index + 1}
                      </div>
                    </div>

                    {/* CATEGORY */}
                    <div className="flex items-center gap-4">
                      <div>
                        <h3 className="text-sm font-semibold text-[#111827]">
                          {item.name}
                        </h3>

                        <p className="text-xs text-gray-500 mt-1">
                          MLM Product Category
                        </p>
                      </div>
                    </div>

                    {/* CODE */}
                    <div>
                      <div className="relative w-fit px-5 py-2 rounded-xl border border-orange-400/40 bg-gradient-to-r from-orange-500 to-orange-400 text-sm font-semibold text-white shadow-[0_0_25px_rgba(255,140,0,0.55)] overflow-hidden">
                        {/* SOFT GLOW */}
                        <div className="absolute -top-4 -right-4 w-12 h-12 bg-orange-200/30 blur-2xl rounded-full" />

                        <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-yellow-200/20 blur-2xl rounded-full" />

                        {/* SMALL EDGE SPARKLES */}
                        <div className="absolute top-1 left-2 text-[8px] text-white/90 animate-pulse">
                          ✦
                        </div>

                        <div className="absolute bottom-1 right-2 text-[7px] text-yellow-100 animate-pulse">
                          ✧
                        </div>

                        {/* CONTENT */}
                        <span className="relative z-10">
                          CODE : {item.code}
                        </span>
                      </div>
                    </div>

                    {/* PRODUCTS */}
                    <div>
                      <p className="text-sm font-semibold text-[#111827]">
                        {item.products}
                      </p>

                      <p className="text-xs text-gray-500 mt-1">
                        Active Inventory
                      </p>
                    </div>

                    {/* ACTION */}
                    <div className="flex items-center gap-2">
                      <button className="h-9 px-4 rounded-lg bg-black text-white text-sm font-medium hover:opacity-90 transition-all">
                        Remove
                      </button>

                      <button className="w-9 h-9 rounded-lg border border-black bg-white text-black flex items-center justify-center text-sm hover:bg-black hover:text-white transition-all">
                        →
                      </button>
                    </div>
                  </div>

                  {/* MOBILE */}
                  <div className="xl:hidden">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-xl border-2 border-dashed border-black flex items-center justify-center text-black text-lg font-semibold shrink-0">
                          {item.name.slice(0, 2).toUpperCase()}
                        </div>

                        <div>
                          <h3 className="text-sm font-semibold text-[#111827]">
                            {item.name}
                          </h3>

                          <p className="text-xs text-gray-500 mt-1">
                            {item.products}
                          </p>
                        </div>
                      </div>

                      <div className="w-10 h-10 rounded-lg border-2 border-dashed border-black flex items-center justify-center text-sm font-semibold shrink-0">
                        {index + 1}
                      </div>
                    </div>

                    <div className="mt-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                      <div className="w-fit px-4 py-2 rounded-lg border border-black/10 bg-[#fafafa] text-sm font-medium text-black">
                        CODE : {item.code}
                      </div>

                      <button className="h-10 px-4 rounded-lg bg-black text-white text-sm font-medium hover:opacity-90 transition-all">
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
