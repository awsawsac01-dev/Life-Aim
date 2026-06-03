"use client";

import { DashboardSidebar } from "@/components/DashboardSidebar";

export default function Page() {
  const products = [
    {
      name: "Health Cure Juice 1+1",
      category: "Health Care",
      mrp: "₹5,000",
      discount: "₹3,300",
      pv: "50",
      gst: "18%",
      dp: "₹1,850",
      image:
        "https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?q=80&w=1200&auto=format&fit=crop",
      description:
        "Health Cure Juice is a natural health drink made with berries and Ayurvedic herbs.",
    },
    {
      name: "Protein Wellness Kit",
      category: "Nutrition",
      mrp: "₹8,500",
      discount: "₹4,200",
      pv: "75",
      gst: "12%",
      dp: "₹3,700",
      image:
        "https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?q=80&w=1200&auto=format&fit=crop",
      description:
        "Premium wellness protein supplement for energy and immunity.",
    },
  ];

  return (
    <div className="flex min-h-screen bg-[#f4f5f7]">
      <DashboardSidebar role="owner" />

      <div className="flex-1 overflow-hidden mt-6">
        <div className="p-4 md:p-6">
          {/* HEADER */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-[#111827]">
                Product Adding
              </h1>

              <p className="text-sm text-gray-500 mt-1">
                Manage MLM products, DP, PV, GST and inventory
              </p>
            </div>
          </div>

          {/* FORM SECTION */}
          <div className=" border border-black/5 rounded-2xl overflow-hidden shadow-sm mb-6">
            <div className=" p-5">
              {/* LEFT */}
              {/* <div className="rounded-2xl border-2 border-dashed border-black bg-transparent p-6 flex flex-col justify-between min-h-[340px]">
                <div>
                  <p className="text-sm text-black/60">
                    MLM Product Management
                  </p>

                  <h2 className="text-3xl font-bold text-black mt-5 leading-tight">
                    Add
                    <br />
                    Products
                  </h2>

                  <p className="text-sm text-gray-600 mt-5 leading-6 max-w-[420px]">
                    Add MLM products, pricing details, GST, PV and inventory
                    management easily.
                  </p>
                </div>

                <div className="mt-8">
                  <div className="inline-flex items-center gap-2 rounded-full border-2 border-dashed border-black px-4 py-2 text-sm text-black font-medium">
                    ● Smart Product Control
                  </div>
                </div>
              </div> */}

              {/* RIGHT */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* CATEGORY */}
                <div className="md:col-span-2">
                  <label className="text-sm font-medium text-[#111827] block mb-2">
                    Select Category
                  </label>

                  <select className="w-full h-11 rounded-xl border border-black/10 bg-white px-4 text-sm text-black outline-none focus:border-black">
                    <option>Health Care</option>
                    <option>Nutrition</option>
                    <option>Beauty</option>
                    <option>Wellness</option>
                  </select>
                </div>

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

                {/* MRP */}
                <div>
                  <label className="text-sm font-medium text-[#111827] block mb-2">
                    Product MRP
                  </label>

                  <input
                    placeholder="Enter Product MRP"
                    className="w-full h-11 rounded-xl border border-black/10 bg-white px-4 text-sm text-black placeholder:text-gray-500 outline-none focus:border-black"
                  />
                </div>

                {/* DP */}
                <div>
                  <label className="text-sm font-medium text-[#111827] block mb-2">
                    Product DP
                  </label>

                  <input
                    placeholder="Enter Product DP"
                    className="w-full h-11 rounded-xl border border-black/10 bg-white px-4 text-sm text-black placeholder:text-gray-500 outline-none focus:border-black"
                  />
                </div>

                {/* DISCOUNT */}
                <div>
                  <label className="text-sm font-medium text-[#111827] block mb-2">
                    Product Discount
                  </label>

                  <input
                    defaultValue="0"
                    className="w-full h-11 rounded-xl border border-black/10 bg-white px-4 text-sm text-black outline-none focus:border-black"
                  />
                </div>

                {/* PV */}
                <div>
                  <label className="text-sm font-medium text-[#111827] block mb-2">
                    Product PV
                  </label>

                  <input
                    placeholder="Enter Product PV"
                    className="w-full h-11 rounded-xl border border-black/10 bg-white px-4 text-sm text-black placeholder:text-gray-500 outline-none focus:border-black"
                  />
                </div>

                {/* GST */}
                <div>
                  <label className="text-sm font-medium text-[#111827] block mb-2">
                    Product GST
                  </label>

                  <input
                    placeholder="Enter Product GST"
                    className="w-full h-11 rounded-xl border border-black/10 bg-white px-4 text-sm text-black placeholder:text-gray-500 outline-none focus:border-black"
                  />
                </div>

                {/* DESCRIPTION */}
                <div className="md:col-span-2">
                  <label className="text-sm font-medium text-[#111827] block mb-2">
                    Product Description
                  </label>

                  <textarea
                    rows={5}
                    placeholder="Enter Product Description"
                    className="w-full rounded-xl border border-black/10 bg-white p-4 text-sm text-black placeholder:text-gray-500 outline-none resize-none focus:border-black"
                  />
                </div>

                {/* FILE */}
                <div className="md:col-span-2">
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
                            Upload Product Image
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

                {/* BUTTON */}
                <div className="md:col-span-2">
                  <button className="w-full h-11 rounded-xl bg-black text-white text-sm font-medium hover:opacity-90 transition-all">
                    Submit Product
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* PRODUCT TABLE */}
          <div className="bg-white border border-black/5 rounded-2xl overflow-hidden shadow-sm">
            {/* TABLE TOP */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 p-5 border-b border-black/5">
              <div>
                <h2 className="text-xl font-semibold text-[#111827]">
                  Product List
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  MLM products with pricing and inventory details
                </p>
              </div>

              <button className="h-10 px-5 rounded-xl bg-black text-white text-sm font-medium hover:opacity-90 transition-all">
                Add Inventory
              </button>
            </div>

            {/* DESKTOP TABLE */}
            <div className="hidden 2xl:block overflow-x-auto">
              {/* HEADER */}
              <div className="min-w-[1600px] grid grid-cols-[70px_110px_100px_220px_170px_100px_120px_80px_80px_100px_2fr_140px_100px] gap-4 px-6 py-4 bg-[#fafafa] border-b border-black/5 text-xs font-semibold uppercase tracking-wide text-gray-400">
                <div>No</div>
                <div>Remove</div>
                <div>Edit</div>
                <div>Product</div>
                <div>Category</div>
                <div>MRP</div>
                <div>Discount</div>
                <div>PV</div>
                <div>GST</div>
                <div>DP</div>
                <div>Description</div>
                <div>Image</div>
                <div>View</div>
              </div>

              {/* ROWS */}
              <div className="divide-y divide-black/5">
                {products.map((item, index) => (
                  <div
                    key={index}
                    className="min-w-[1600px] grid grid-cols-[70px_110px_100px_220px_170px_100px_120px_80px_80px_100px_2fr_140px_100px] gap-4 items-center px-6 py-5 hover:bg-[#fafafa] transition-all"
                  >
                    {/* NUMBER */}
                    <div>
                      <div className="w-10 h-10 rounded-lg border-2 border-dashed text-black border-black flex items-center justify-center text-sm font-semibold">
                        {index + 1}
                      </div>
                    </div>

                    {/* REMOVE */}
                    <button className="h-9 px-4 rounded-lg bg-black text-white text-sm font-medium hover:opacity-90 transition-all">
                      Remove
                    </button>

                    {/* EDIT */}
                    <button className="h-9 px-4 rounded-lg border border-black/10 bg-white text-black text-sm font-medium hover:bg-black hover:text-white transition-all">
                      Edit
                    </button>

                    {/* PRODUCT */}
                    <div>
                      <h3 className="text-sm font-semibold text-[#111827]">
                        {item.name}
                      </h3>
                    </div>

                    {/* CATEGORY */}
                    <div>
                      <div className="relative w-fit px-4 py-2 rounded-xl border border-orange-400/40 bg-gradient-to-r from-orange-500 to-orange-400 text-sm font-semibold text-white shadow-[0_0_25px_rgba(255,140,0,0.55)] overflow-hidden">
                        <div className="absolute top-1 left-2 text-[8px] text-white/90 animate-pulse">
                          ✦
                        </div>

                        <div className="absolute bottom-1 right-2 text-[7px] text-yellow-100 animate-pulse">
                          ✧
                        </div>

                        <span className="relative z-10">{item.category}</span>
                      </div>
                    </div>

                    {/* VALUES */}
                    <div className="text-sm font-semibold text-[#111827]">
                      {item.mrp}
                    </div>

                    <div className="text-sm font-semibold text-red-500">
                      {item.discount}
                    </div>

                    <div className="text-sm text-[#111827]">{item.pv}</div>

                    <div className="text-sm text-[#111827]">{item.gst}</div>

                    <div className="text-sm font-semibold text-[#111827]">
                      {item.dp}
                    </div>

                    {/* DESCRIPTION */}
                    <div>
                      <p className="text-sm text-gray-600 leading-6">
                        {item.description}
                      </p>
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
                    <button className="h-9 px-4 rounded-lg bg-black text-white text-sm font-medium hover:opacity-90 transition-all">
                      View
                    </button>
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
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="text-lg font-semibold text-[#111827]">
                          {item.name}
                        </h3>

                        <div className="mt-3 relative w-fit px-4 py-2 rounded-xl border border-orange-400/40 bg-gradient-to-r from-orange-500 to-orange-400 text-sm font-semibold text-white shadow-[0_0_25px_rgba(255,140,0,0.55)] overflow-hidden">
                          <div className="absolute top-1 left-2 text-[8px] text-white/90 animate-pulse">
                            ✦
                          </div>

                          <div className="absolute bottom-1 right-2 text-[7px] text-yellow-100 animate-pulse">
                            ✧
                          </div>

                          <span className="relative z-10">{item.category}</span>
                        </div>
                      </div>

                      <div className="w-10 h-10 rounded-lg border-2 border-dashed border-black flex items-center justify-center text-sm font-semibold shrink-0">
                        {index + 1}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mt-6">
                      <div>
                        <p className="text-xs uppercase text-gray-400">MRP</p>

                        <p className="text-sm font-semibold text-[#111827] mt-1">
                          {item.mrp}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs uppercase text-gray-400">DP</p>

                        <p className="text-sm font-semibold text-[#111827] mt-1">
                          {item.dp}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs uppercase text-gray-400">GST</p>

                        <p className="text-sm text-[#111827] mt-1">
                          {item.gst}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs uppercase text-gray-400">PV</p>

                        <p className="text-sm text-[#111827] mt-1">{item.pv}</p>
                      </div>
                    </div>

                    <p className="text-sm text-gray-600 leading-6 mt-6">
                      {item.description}
                    </p>

                    <div className="grid grid-cols-3 gap-3 mt-6">
                      <button className="h-10 rounded-lg bg-black text-white text-sm font-medium hover:opacity-90 transition-all">
                        Remove
                      </button>

                      <button className="h-10 rounded-lg border border-black/10 bg-white text-black text-sm font-medium hover:bg-black hover:text-white transition-all">
                        Edit
                      </button>

                      <button className="h-10 rounded-lg bg-black text-white text-sm font-medium hover:opacity-90 transition-all">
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
