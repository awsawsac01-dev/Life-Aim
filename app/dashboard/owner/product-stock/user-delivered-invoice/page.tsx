"use client";

import { DashboardSidebar } from "@/components/DashboardSidebar";
import Lottie from "lottie-react";

import invoiceAnimation from "@/public/animations/direct-hit.json";
export default function Page() {
  const invoices = [
    {
      status: "Delivered",
      username: "LA183474",
      invoiceDate: "15-05-2026",
      invoiceNumber: "INV-2026-001",
      trackId: "TRK983472",
      product: "Royal Package",
      mrp: "₹12,000",
      dp: "₹9,500",
      discount: "₹1,000",
      shipping: "₹120",
      sv: "450",
      total: "₹10,620",
      gst: "18%",
      deliveryType: "Courier",
    },
    {
      status: "Delivered",
      username: "LA100001",
      invoiceDate: "17-05-2026",
      invoiceNumber: "INV-2026-002",
      trackId: "TRK238882",
      product: "Starter Kit",
      mrp: "₹7,000",
      dp: "₹5,400",
      discount: "₹700",
      shipping: "₹100",
      sv: "210",
      total: "₹5,800",
      gst: "12%",
      deliveryType: "Express",
    },
  ];

  return (
    <div className="flex min-h-screen bg-[#f4f5f7]">
      <DashboardSidebar role="owner" />

      <div className="flex-1 overflow-hidden mt-7 ">
        <div className="p-4 md:p-6">
          {/* HEADER */}
          <div className="flex items-center justify-between gap-6 mb-6 flex-wrap">
            {/* LEFT SIDE */}
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-[#111827]">
                User Delivered Invoice
              </h1>

              <p className="text-sm text-gray-500 mt-1">
                Monitor delivered MLM invoices and shipment tracking
              </p>
            </div>

            {/* RIGHT SIDE ONLY LOTTIE */}
            <div className="w-[140px] h-[140px] mr-20 -mt-5">
              <Lottie
                animationData={invoiceAnimation}
                loop={true}
                className="w-full h-full"
              />
            </div>
          </div>

          {/* ALERT */}
          <div className="rounded-2xl border-2 border-dashed border-red-500 bg-transparent p-5 mb-6">
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl border-2 border-dashed border-red-500 flex items-center justify-center text-red-500 text-lg font-semibold shrink-0">
                !
              </div>

              <div>
                <h2 className="text-lg font-semibold text-red-500">
                  Delivery Sync Alert
                </h2>

                <p className="text-sm text-red-400 mt-2 leading-6">
                  Some delivered invoices are not fully synced with shipment
                  services.
                </p>
              </div>
            </div>
          </div>

          {/* TABLE */}
          <div className="bg-white border border-black/5 rounded-2xl overflow-hidden shadow-sm">
            {/* TABLE TOP */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 p-5 border-b border-black/5">
              <div>
                <h2 className="text-xl font-semibold text-[#111827]">
                  Delivered Invoice List
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  User delivered orders and invoice analytics
                </p>
              </div>

              <button className="h-10 px-5 rounded-xl bg-black text-white text-sm font-medium hover:opacity-90 transition-all">
                Export Invoices
              </button>
            </div>

            {/* DESKTOP TABLE */}
            <div className="hidden 2xl:block overflow-x-auto">
              {/* TABLE HEADER */}
              <div className="min-w-[1900px] grid grid-cols-[70px_150px_150px_160px_190px_160px_120px_120px_140px_140px_100px_140px_100px_160px_140px] gap-4 px-6 py-4 bg-[#fafafa] border-b border-black/5 text-xs font-semibold uppercase tracking-wide text-gray-400">
                <div>No</div>
                <div>Status</div>
                <div>User</div>
                <div>Date</div>
                <div>Invoice No</div>
                <div>Track ID</div>
                <div>MRP</div>
                <div>DP</div>
                <div>Discount</div>
                <div>Shipping</div>
                <div>SV</div>
                <div>Total</div>
                <div>GST</div>
                <div>Delivery</div>
                <div>Action</div>
              </div>

              {/* ROWS */}
              <div className="divide-y divide-black/5">
                {invoices.map((item, index) => (
                  <div
                    key={index}
                    className="min-w-[1900px] grid grid-cols-[70px_150px_150px_160px_190px_160px_120px_120px_140px_140px_100px_140px_100px_160px_140px] gap-4 items-center px-6 py-5 hover:bg-[#fafafa] transition-all"
                  >
                    {/* NUMBER */}
                    <div>
                      <div className="w-10 h-10 text-black rounded-lg border-2 border-dashed border-black flex items-center justify-center text-sm font-semibold">
                        {index + 1}
                      </div>
                    </div>

                    {/* STATUS */}
                    <div>
                      <div className="relative w-fit px-4 py-2 rounded-xl border border-green-400/40 bg-gradient-to-r from-green-500 to-emerald-500 text-xs font-semibold text-white shadow-[0_0_25px_rgba(34,197,94,0.45)] overflow-hidden">
                        <div className="absolute top-1 left-2 text-[8px] text-white/90 animate-pulse">
                          ✦
                        </div>

                        <div className="absolute bottom-1 right-2 text-[7px] text-green-100 animate-pulse">
                          ✧
                        </div>

                        <span className="relative z-10">{item.status}</span>
                      </div>
                    </div>

                    {/* USER */}
                    <div>
                      <p className="text-sm font-semibold text-[#111827]">
                        {item.username}
                      </p>
                    </div>

                    {/* DATE */}
                    <div>
                      <p className="text-sm text-gray-600">
                        {item.invoiceDate}
                      </p>
                    </div>

                    {/* INVOICE */}
                    <div>
                      <p className="text-sm font-semibold text-[#111827]">
                        {item.invoiceNumber}
                      </p>
                    </div>

                    {/* TRACK */}
                    <div>
                      <p className="text-sm font-semibold text-[#111827]">
                        {item.trackId}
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

                    {/* DISCOUNT */}
                    <div>
                      <p className="text-sm font-semibold text-red-500">
                        {item.discount}
                      </p>
                    </div>

                    {/* SHIPPING */}
                    <div>
                      <p className="text-sm text-[#111827]">{item.shipping}</p>
                    </div>

                    {/* SV */}
                    <div>
                      <p className="text-sm text-[#111827]">{item.sv}</p>
                    </div>

                    {/* TOTAL */}
                    <div>
                      <div className="relative w-fit px-4 py-2 rounded-xl border border-orange-400/40 bg-gradient-to-r from-orange-500 to-orange-400 text-sm font-semibold text-white shadow-[0_0_25px_rgba(255,140,0,0.55)] overflow-hidden">
                        <div className="absolute top-1 left-2 text-[8px] text-white/90 animate-pulse">
                          ✦
                        </div>

                        <div className="absolute bottom-1 right-2 text-[7px] text-yellow-100 animate-pulse">
                          ✧
                        </div>

                        <span className="relative z-10">{item.total}</span>
                      </div>
                    </div>

                    {/* GST */}
                    <div>
                      <p className="text-sm font-semibold text-[#111827]">
                        {item.gst}
                      </p>
                    </div>

                    {/* DELIVERY */}
                    <div>
                      <div className="w-fit px-4 py-2 rounded-xl border border-black/10 bg-[#fafafa] text-sm font-medium text-black">
                        {item.deliveryType}
                      </div>
                    </div>

                    {/* ACTION */}
                    <div className="flex items-center gap-2">
                      <button className="h-10 px-4 rounded-xl bg-black text-white text-sm font-medium hover:opacity-90 transition-all">
                        View
                      </button>

                      <button className="w-10 h-10 rounded-xl border border-black/10 bg-white flex items-center justify-center text-sm hover:bg-black hover:text-white transition-all">
                        →
                      </button>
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
                          {item.invoiceNumber}
                        </h3>

                        <p className="text-sm text-gray-500 mt-1">
                          {item.username}
                        </p>
                      </div>

                      <div className="w-10 h-10 rounded-lg border-2 border-dashed border-black flex items-center justify-center text-sm font-semibold shrink-0">
                        {index + 1}
                      </div>
                    </div>

                    {/* STATUS */}
                    <div className="mt-5">
                      <div className="relative w-fit px-4 py-2 rounded-xl border border-green-400/40 bg-gradient-to-r from-green-500 to-emerald-500 text-xs font-semibold text-white shadow-[0_0_25px_rgba(34,197,94,0.45)] overflow-hidden">
                        <div className="absolute top-1 left-2 text-[8px] text-white/90 animate-pulse">
                          ✦
                        </div>

                        <div className="absolute bottom-1 right-2 text-[7px] text-green-100 animate-pulse">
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
                          {item.invoiceDate}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs uppercase text-gray-400">
                          Track ID
                        </p>

                        <p className="text-sm font-medium text-[#111827] mt-1">
                          {item.trackId}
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

                    {/* TOTAL */}
                    <div className="mt-6">
                      <div className="relative w-fit px-4 py-2 rounded-xl border border-orange-400/40 bg-gradient-to-r from-orange-500 to-orange-400 text-sm font-semibold text-white shadow-[0_0_25px_rgba(255,140,0,0.55)] overflow-hidden">
                        <div className="absolute top-1 left-2 text-[8px] text-white/90 animate-pulse">
                          ✦
                        </div>

                        <div className="absolute bottom-1 right-2 text-[7px] text-yellow-100 animate-pulse">
                          ✧
                        </div>

                        <span className="relative z-10">{item.total}</span>
                      </div>
                    </div>

                    {/* BUTTONS */}
                    <div className="grid grid-cols-2 gap-3 mt-6">
                      <button className="h-10 rounded-xl bg-black text-white text-sm font-medium hover:opacity-90 transition-all">
                        View
                      </button>

                      <button className="h-10 rounded-xl border border-black/10 bg-white text-black text-sm font-medium hover:bg-black hover:text-white transition-all">
                        Details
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
