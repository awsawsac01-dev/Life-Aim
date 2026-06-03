"use client";

import { DashboardSidebar } from "@/components/DashboardSidebar";

export default function Page() {
  const invoices = [
    {
      user: "LA183474",
      invoice: "INV001/2025-26",
      date: "15/May/2026",
      product: "1.00",
      mrp: "₹5,000",
      dp: "₹1,850",
      status: "Pending",
    },
    {
      user: "LA147344",
      invoice: "INV002/2025-26",
      date: "15/May/2026",
      product: "1.00",
      mrp: "₹1,00,000",
      dp: "₹37,000",
      status: "Pending",
    },
    {
      user: "LA867797",
      invoice: "INV003/2025-26",
      date: "15/May/2026",
      product: "1.00",
      mrp: "₹1,00,000",
      dp: "₹37,000",
      status: "Pending",
    },
    {
      user: "LA147344",
      invoice: "INV004/2025-26",
      date: "15/May/2026",
      product: "1.00",
      mrp: "₹5,00,000",
      dp: "₹1,85,000",
      status: "Pending",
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
                User Pending Invoice
              </h1>

              <p className="text-sm text-gray-500 mt-1">
                Manage MLM invoice delivery and tracking updates
              </p>
            </div>
          </div>

          {/* MAIN TABLE */}
          <div className="bg-white border border-black/5 rounded-2xl overflow-hidden shadow-sm">
            {/* TOP */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 p-5 border-b border-black/5">
              <div>
                <h2 className="text-xl font-semibold text-[#111827]">
                  Pending Invoice List
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  Update delivery status and tracking IDs
                </p>
              </div>

              <button className="h-10 px-5 rounded-xl bg-black text-white text-sm font-medium hover:opacity-90 transition-all">
                Export Pending
              </button>
            </div>

            {/* DESKTOP TABLE */}
            <div className="hidden 2xl:block overflow-x-auto">
              {/* HEADER */}
              <div className="min-w-[1700px] grid grid-cols-[70px_140px_160px_220px_140px_150px_150px_170px_190px_100px_130px_130px] gap-4 px-6 py-4 bg-[#fafafa] border-b border-black/5 text-xs font-semibold uppercase tracking-wide text-gray-400">
                <div>No</div>
                <div>Status</div>
                <div>Delivered</div>
                <div>Track ID</div>
                <div>Update</div>
                <div>Tracking</div>
                <div>User</div>
                <div>Invoice Date</div>
                <div>Invoice No</div>
                <div>Product</div>
                <div>Total MRP</div>
                <div>Total DP</div>
              </div>

              {/* ROWS */}
              <div className="divide-y divide-black/5">
                {invoices.map((item, index) => (
                  <div
                    key={index}
                    className="min-w-[1700px] grid grid-cols-[70px_140px_160px_220px_140px_150px_150px_170px_190px_100px_130px_130px] gap-4 items-center px-6 py-5 hover:bg-[#fafafa] transition-all"
                  >
                    {/* NUMBER */}
                    <div>
                      <div className="w-10 h-10 rounded-lg text-black  border-2 border-dashed border-black flex items-center justify-center text-sm font-semibold">
                        {index + 1}
                      </div>
                    </div>

                    {/* STATUS */}
                    <div>
                      <div className="w-fit px-4 py-2 rounded-xl border border-orange-400/40 bg-gradient-to-r from-orange-500 to-orange-400 text-xs font-semibold text-white shadow-[0_0_25px_rgba(255,140,0,0.55)] overflow-hidden relative">
                        <div className="absolute top-1 left-2 text-[8px] text-white/90 animate-pulse">
                          ✦
                        </div>

                        <div className="absolute bottom-1 right-2 text-[7px] text-yellow-100 animate-pulse">
                          ✧
                        </div>

                        <span className="relative z-10">{item.status}</span>
                      </div>
                    </div>

                    {/* DELIVER */}
                    <div>
                      <button className="h-10 px-4 rounded-xl bg-black text-white text-sm font-medium hover:opacity-90 transition-all">
                        Delivered
                      </button>
                    </div>

                    {/* TRACK INPUT */}
                    <div>
                      <input
                        placeholder="Enter Track ID"
                        className="w-full h-11 rounded-xl border border-black bg-white px-4 text-sm text-black placeholder:text-gray-500 outline-none focus:border-black"
                      />
                    </div>

                    {/* UPDATE */}
                    <div>
                      <button className="h-10 px-4 rounded-xl border border-black/10 bg-white text-black text-sm font-medium hover:bg-black hover:text-white transition-all">
                        Update
                      </button>
                    </div>

                    {/* TRACK */}
                    <div>
                      <p className="text-sm font-semibold text-[#111827]">
                        TRK00{index + 1}
                      </p>
                    </div>

                    {/* USER */}
                    <div>
                      <p className="text-sm font-semibold text-[#111827]">
                        {item.user}
                      </p>
                    </div>

                    {/* DATE */}
                    <div>
                      <p className="text-sm text-gray-600">{item.date}</p>
                    </div>

                    {/* INVOICE */}
                    <div>
                      <p className="text-sm font-semibold text-[#111827]">
                        {item.invoice}
                      </p>
                    </div>

                    {/* PRODUCT */}
                    <div>
                      <p className="text-sm font-semibold text-[#111827]">
                        {item.product}
                      </p>
                    </div>

                    {/* MRP */}
                    <div>
                      <p className="text-sm font-semibold text-[#111827]">
                        {item.mrp}
                      </p>
                    </div>

                    {/* DP */}
                    <div>
                      <p className="text-sm font-semibold text-[#111827]">
                        {item.dp}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* MOBILE */}
            <div className="2xl:hidden p-4 space-y-5">
              {invoices.map((item, index) => (
                <div
                  key={index}
                  className="rounded-2xl border border-black/5 bg-white overflow-hidden"
                >
                  <div className="p-5">
                    {/* TOP */}
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="text-lg font-semibold text-[#111827]">
                          {item.invoice}
                        </h3>

                        <p className="text-sm text-gray-500 mt-1">
                          {item.user}
                        </p>
                      </div>

                      <div className="w-10 h-10 rounded-lg border-2 border-dashed border-black flex items-center justify-center text-sm font-semibold shrink-0">
                        {index + 1}
                      </div>
                    </div>

                    {/* STATUS */}
                    <div className="mt-5">
                      <div className="relative w-fit px-4 py-2 rounded-xl border border-orange-400/40 bg-gradient-to-r from-orange-500 to-orange-400 text-xs font-semibold text-white shadow-[0_0_25px_rgba(255,140,0,0.55)] overflow-hidden">
                        <div className="absolute top-1 left-2 text-[8px] text-white/90 animate-pulse">
                          ✦
                        </div>

                        <div className="absolute bottom-1 right-2 text-[7px] text-yellow-100 animate-pulse">
                          ✧
                        </div>

                        <span className="relative z-10">{item.status}</span>
                      </div>
                    </div>

                    {/* DETAILS */}
                    <div className="grid grid-cols-2 gap-4 mt-6">
                      <div>
                        <p className="text-xs uppercase text-gray-400">
                          Invoice Date
                        </p>

                        <p className="text-sm font-medium text-[#111827] mt-1">
                          {item.date}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs uppercase text-gray-400">
                          Product
                        </p>

                        <p className="text-sm font-medium text-[#111827] mt-1">
                          {item.product}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs uppercase text-gray-400">
                          Total MRP
                        </p>

                        <p className="text-sm font-semibold text-[#111827] mt-1">
                          {item.mrp}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs uppercase text-gray-400">
                          Total DP
                        </p>

                        <p className="text-sm font-semibold text-[#111827] mt-1">
                          {item.dp}
                        </p>
                      </div>
                    </div>

                    {/* INPUT */}
                    <div className="mt-6">
                      <input
                        placeholder="Enter Track ID"
                        className="w-full h-11 rounded-xl border border-black bg-white px-4 text-sm text-black placeholder:text-gray-500 outline-none "
                      />
                    </div>

                    {/* BUTTONS */}
                    <div className="grid grid-cols-2 gap-3 mt-5">
                      <button className="h-10 rounded-xl bg-black text-white text-sm font-medium hover:opacity-90 transition-all">
                        Delivered
                      </button>

                      <button className="h-10 rounded-xl border border-black/10 bg-white text-black text-sm font-medium hover:bg-black hover:text-white transition-all">
                        Update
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
