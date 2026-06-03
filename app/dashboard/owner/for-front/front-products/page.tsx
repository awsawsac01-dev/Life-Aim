"use client";

import { DashboardSidebar } from "@/components/DashboardSidebar";

export default function Page() {
  const products = [
    {
      name: "Health Cure Juice 1+1",
      mrp: "₹1,700",
      image:
        "https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?q=80&w=1200&auto=format&fit=crop",
      badge: "Trending",
    },
    {
      name: "Bio Magnetic Matters",
      mrp: "₹15,000",
      image:
        "https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?q=80&w=1200&auto=format&fit=crop",
      badge: "Best Seller",
    },
    {
      name: "Mobile Anti Radiation Chip",
      mrp: "₹350",
      image:
        "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=1200&auto=format&fit=crop",
      badge: "Popular",
    },
    {
      name: "Demo Product",
      mrp: "₹250",
      image:
        "https://images.unsplash.com/photo-1556740749-887f6717d7e4?q=80&w=1200&auto=format&fit=crop",
      badge: "New",
    },
  ];

  return (
    <div className="flex min-h-screen bg-[#f4f5f7]">
      <DashboardSidebar role="owner" />

      <div className="flex-1 overflow-hidden">
        <div className="p-4 md:p-6">
          {/* HEADER */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-[#111827]">
                Front Products
              </h1>

              <p className="text-sm text-gray-500 mt-1">
                Manage homepage featured MLM products and front display
              </p>
            </div>

            <button className="h-10 px-5 rounded-xl bg-black text-white text-sm font-medium hover:opacity-90 transition-all">
              Home
            </button>
          </div>

          {/* FORM SECTION */}
          <div className="bg-white border border-black/5 rounded-2xl overflow-hidden shadow-sm mb-6">
            <div className="grid grid-cols-1 xl:grid-cols-[0.9fr_1.1fr] gap-6 p-5">
              {/* LEFT */}
              <div className="rounded-2xl border-2 border-dashed border-black bg-transparent p-6 flex flex-col justify-between min-h-[340px]">
                <div>
                  <p className="text-sm text-black/60">MLM Front Store</p>

                  <h2 className="text-3xl font-bold text-black mt-5 leading-tight">
                    Front
                    <br />
                    Products
                  </h2>

                  <p className="text-sm text-gray-600 mt-5 leading-6 max-w-[420px]">
                    Add homepage featured MLM products and showcase trending
                    premium items for customers.
                  </p>
                </div>

                <div className="mt-8">
                  <div className="inline-flex items-center gap-2 rounded-full border-2 border-dashed border-black px-4 py-2 text-sm text-black font-medium">
                    ● Homepage Product Showcase
                  </div>
                </div>
              </div>

              {/* RIGHT */}
              <div className="flex flex-col gap-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {/* PRODUCT NAME */}
                  <div>
                    <label className="text-sm font-medium text-[#111827] block mb-2">
                      Product Name
                    </label>

                    <input
                      placeholder="Enter Product Name"
                      className="w-full h-11 rounded-xl border border-black/10 bg-white px-4 text-sm text-black placeholder:text-gray-500 outline-none focus:border-black"
                    />
                  </div>

                  {/* PRODUCT MRP */}
                  <div>
                    <label className="text-sm font-medium text-[#111827] block mb-2">
                      Product MRP
                    </label>

                    <input
                      placeholder="Enter Product MRP"
                      className="w-full h-11 rounded-xl border border-black/10 bg-white px-4 text-sm text-black placeholder:text-gray-500 outline-none focus:border-black"
                    />
                  </div>
                </div>

                {/* UPLOAD */}
                <div>
                  <label className="text-sm font-medium text-[#111827] block mb-2">
                    Upload Product Image
                  </label>

                  <div className="rounded-2xl border-2 border-dashed border-black p-6 bg-transparent">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-5">
                      <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-xl border-2 border-dashed border-black flex items-center justify-center text-black text-xl">
                          ↑
                        </div>

                        <div>
                          <p className="text-sm font-semibold text-black">
                            Upload Front Product
                          </p>

                          <p className="text-xs text-gray-500 mt-1">
                            PNG, JPG, WEBP supported
                          </p>
                        </div>
                      </div>

                      <input
                        type="file"
                        className="block w-full md:w-auto text-sm text-gray-500
                        file:mr-4 file:py-2.5 file:px-4
                        file:rounded-xl file:border-0
                        file:bg-black file:text-white
                        file:text-sm file:font-medium hover:file:opacity-90"
                      />
                    </div>
                  </div>
                </div>

                {/* PREVIEW */}
                <div className="rounded-2xl border border-black/10 bg-[#fafafa] p-5">
                  <div className="flex items-center gap-4">
                    <img
                      src="https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?q=80&w=1200&auto=format&fit=crop"
                      className="w-20 h-20 rounded-xl object-cover border border-black/10"
                      alt=""
                    />

                    <div>
                      <h3 className="text-sm font-semibold text-[#111827]">
                        Product Preview
                      </h3>

                      <p className="text-xs text-gray-500 mt-1">
                        Homepage featured product
                      </p>
                    </div>
                  </div>
                </div>

                {/* BUTTON */}
                <button className="h-11 rounded-xl bg-black text-white text-sm font-medium hover:opacity-90 transition-all">
                  Submit Product
                </button>
              </div>
            </div>
          </div>

          {/* PRODUCT TABLE */}
          <div className="bg-white border border-black/5 rounded-2xl overflow-hidden shadow-sm">
            {/* TABLE TOP */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 p-5 border-b border-black/5">
              <div>
                <h2 className="text-xl font-semibold text-[#111827]">
                  Front Product List
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  Homepage featured product management
                </p>
              </div>

              <button className="h-10 px-5 rounded-xl bg-black text-white text-sm font-medium hover:opacity-90 transition-all">
                Add Featured
              </button>
            </div>

            {/* DESKTOP TABLE */}
            <div className="hidden 2xl:block overflow-x-auto">
              {/* HEADER */}
              <div className="min-w-[1450px] grid grid-cols-[70px_120px_100px_1.5fr_160px_200px_120px] gap-4 px-6 py-4 bg-[#fafafa] border-b border-black/5 text-xs font-semibold uppercase tracking-wide text-gray-400">
                <div>No</div>
                <div>Remove</div>
                <div>Edit</div>
                <div>Product</div>
                <div>MRP</div>
                <div>Image</div>
                <div>View</div>
              </div>

              {/* ROWS */}
              <div className="divide-y divide-black/5">
                {products.map((item, index) => (
                  <div
                    key={index}
                    className="min-w-[1450px] grid grid-cols-[70px_120px_100px_1.5fr_160px_200px_120px] gap-4 items-center px-6 py-5 hover:bg-[#fafafa] transition-all"
                  >
                    {/* NUMBER */}
                    <div>
                      <div className="w-10 h-10 rounded-lg border-2 text-black border-dashed border-black flex items-center justify-center text-sm font-semibold">
                        {index + 1}
                      </div>
                    </div>

                    {/* REMOVE */}
                    <div>
                      <button className="h-10 px-4 rounded-xl bg-black text-white text-sm font-medium hover:opacity-90 transition-all">
                        Remove
                      </button>
                    </div>

                    {/* EDIT */}
                    <div>
                      <button className="h-10 px-4 rounded-xl border border-black/10 bg-white text-black text-sm font-medium hover:bg-black hover:text-white transition-all">
                        Edit
                      </button>
                    </div>

                    {/* PRODUCT */}
                    <div className="flex items-center gap-4 min-w-0">
                      <div className="w-14 h-14 rounded-xl border-2 border-dashed border-black flex items-center justify-center text-black text-sm font-semibold shrink-0">
                        {item.name.slice(0, 2).toUpperCase()}
                      </div>

                      <div className="min-w-0">
                        <h3 className="text-sm font-semibold text-[#111827] truncate">
                          {item.name}
                        </h3>

                        {/* BADGE */}
                        <div className="mt-3 relative w-fit px-4 py-2 rounded-xl border border-orange-400/40 bg-gradient-to-r from-orange-500 to-orange-400 text-xs font-semibold text-white shadow-[0_0_25px_rgba(255,140,0,0.55)] overflow-hidden">
                          <div className="absolute top-1 left-2 text-[8px] text-white/90 animate-pulse">
                            ✦
                          </div>

                          <div className="absolute bottom-1 right-2 text-[7px] text-yellow-100 animate-pulse">
                            ✧
                          </div>

                          <span className="relative z-10">{item.badge}</span>
                        </div>
                      </div>
                    </div>

                    {/* MRP */}
                    <div>
                      <div className="relative w-fit px-4 py-2 rounded-xl border border-orange-400/40 bg-gradient-to-r from-orange-500 to-orange-400 text-sm font-semibold text-white shadow-[0_0_25px_rgba(255,140,0,0.55)] overflow-hidden">
                        <div className="absolute top-1 left-2 text-[8px] text-white/90 animate-pulse">
                          ✦
                        </div>

                        <div className="absolute bottom-1 right-2 text-[7px] text-yellow-100 animate-pulse">
                          ✧
                        </div>

                        <span className="relative z-10">{item.mrp}</span>
                      </div>
                    </div>

                    {/* IMAGE */}
                    <div>
                      <img
                        src={item.image}
                        className="w-[110px] h-[80px] rounded-xl object-cover border border-black/10"
                        alt=""
                      />
                    </div>

                    {/* VIEW */}
                    <div>
                      <button className="h-10 px-4 rounded-xl bg-black text-white text-sm font-medium hover:opacity-90 transition-all">
                        View
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* MOBILE */}
            <div className="2xl:hidden p-4 space-y-5">
              {products.map((item, index) => (
                <div
                  key={index}
                  className="rounded-2xl border border-black/5 bg-white overflow-hidden"
                >
                  <img
                    src={item.image}
                    className="w-full h-[220px] object-cover"
                    alt=""
                  />

                  <div className="p-5">
                    {/* TOP */}
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="text-lg font-semibold text-[#111827] leading-tight">
                          {item.name}
                        </h3>

                        {/* BADGE */}
                        <div className="mt-3 relative w-fit px-4 py-2 rounded-xl border border-orange-400/40 bg-gradient-to-r from-orange-500 to-orange-400 text-xs font-semibold text-white shadow-[0_0_25px_rgba(255,140,0,0.55)] overflow-hidden">
                          <div className="absolute top-1 left-2 text-[8px] text-white/90 animate-pulse">
                            ✦
                          </div>

                          <div className="absolute bottom-1 right-2 text-[7px] text-yellow-100 animate-pulse">
                            ✧
                          </div>

                          <span className="relative z-10">{item.badge}</span>
                        </div>
                      </div>

                      <div className="w-10 h-10 rounded-lg border-2 border-dashed border-black flex items-center justify-center text-sm font-semibold shrink-0">
                        {index + 1}
                      </div>
                    </div>

                    {/* PRICE */}
                    <div className="mt-6">
                      <p className="text-xs uppercase text-gray-400">
                        Product Price
                      </p>

                      <div className="mt-3 relative w-fit px-4 py-2 rounded-xl border border-orange-400/40 bg-gradient-to-r from-orange-500 to-orange-400 text-sm font-semibold text-white shadow-[0_0_25px_rgba(255,140,0,0.55)] overflow-hidden">
                        <div className="absolute top-1 left-2 text-[8px] text-white/90 animate-pulse">
                          ✦
                        </div>

                        <div className="absolute bottom-1 right-2 text-[7px] text-yellow-100 animate-pulse">
                          ✧
                        </div>

                        <span className="relative z-10">{item.mrp}</span>
                      </div>
                    </div>

                    {/* BUTTONS */}
                    <div className="grid grid-cols-3 gap-3 mt-6">
                      <button className="h-10 rounded-xl bg-black text-white text-sm font-medium hover:opacity-90 transition-all">
                        Remove
                      </button>

                      <button className="h-10 rounded-xl border border-black/10 bg-white text-black text-sm font-medium hover:bg-black hover:text-white transition-all">
                        Edit
                      </button>

                      <button className="h-10 rounded-xl bg-black text-white text-sm font-medium hover:opacity-90 transition-all">
                        View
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
