"use client";

import { DashboardSidebar } from "@/components/DashboardSidebar";

export default function Page() {
  const shippingCharges = [
    {
      range: "0 - 1000",
      amount: "₹100.00",
    },
    {
      range: "1000 - 2000",
      amount: "₹175.00",
    },
    {
      range: "2000 - 5000",
      amount: "₹350.00",
    },
    {
      range: "5000 and Above",
      amount: "₹0.00",
    },
  ];

  return (
    <div className="flex min-h-screen bg-[#f4f5f7]">
      <DashboardSidebar role="owner" />

      <div className="flex-1 overflow-hidden mt-7">
        <div className="p-4 md:p-6">
          {/* HEADER */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-[#111827]">
                Shipping Charges
              </h1>

              <p className="text-sm text-gray-500 mt-1">
                Configure MLM delivery charges and shipping slabs
              </p>
            </div>
          </div>

          {/* MAIN SECTION */}
          <div className="bg-white border border-black/5 rounded-2xl overflow-hidden shadow-sm mb-6">
            <div className="grid grid-cols-1 xl:grid-cols-[0.9fr_1.1fr] gap-6 p-5">
              {/* LEFT */}
              <div className="rounded-2xl border-2 border-dashed border-black bg-transparent p-6 flex flex-col justify-between min-h-[340px]">
                <div>
                  <p className="text-sm text-black/60">
                    MLM Shipping Management
                  </p>

                  <h2 className="text-3xl font-bold text-black mt-5 leading-tight">
                    Shipping
                    <br />
                    Charges
                  </h2>

                  <p className="text-sm text-gray-600 mt-5 leading-6 max-w-[420px]">
                    Configure delivery charges for different order amounts and
                    optimize MLM shipment calculations.
                  </p>
                </div>

                <div className="mt-8">
                  <div className="inline-flex items-center gap-2 rounded-full border-2 border-dashed border-black px-4 py-2 text-sm text-black font-medium">
                    ● Smart Delivery Pricing
                  </div>
                </div>
              </div>

              {/* RIGHT */}
              <div className="flex flex-col gap-5">
                {shippingCharges.map((item, index) => (
                  <div
                    key={index}
                    className="rounded-2xl border border-black/10 bg-[#fafafa] p-5 hover:bg-white transition-all"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 mb-5">
                      <div>
                        <p className="text-xs uppercase tracking-wide text-gray-400 font-medium">
                          Shipping Slab
                        </p>

                        <h3 className="text-lg font-semibold text-[#111827] mt-2">
                          {item.range}
                        </h3>
                      </div>

                      {/* AMOUNT TAG */}
                      <div className="relative w-fit px-5 py-2 rounded-xl border border-orange-400/40 bg-gradient-to-r from-orange-500 to-orange-400 text-sm font-semibold text-white shadow-[0_0_25px_rgba(255,140,0,0.55)] overflow-hidden">
                        <div className="absolute top-1 left-2 text-[8px] text-white/90 animate-pulse">
                          ✦
                        </div>

                        <div className="absolute bottom-1 right-2 text-[7px] text-yellow-100 animate-pulse">
                          ✧
                        </div>

                        <span className="relative z-10">{item.amount}</span>
                      </div>
                    </div>

                    {/* INPUT */}
                    <input
                      defaultValue={item.amount}
                      className="w-full h-11 rounded-xl border border-black/10 bg-white px-4 text-sm text-black outline-none focus:border-black"
                    />
                  </div>
                ))}

                {/* BUTTON */}
                <button className="h-11 rounded-xl bg-black text-white text-sm font-medium hover:opacity-90 transition-all">
                  Update Shipping Charges
                </button>
              </div>
            </div>
          </div>

          {/* SUMMARY */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
            {shippingCharges.map((item, index) => (
              <div
                key={index}
                className="bg-white border border-black/5 rounded-2xl p-5 shadow-sm"
              >
                <div className="w-12 h-12 rounded-xl border-2 text-black border-dashed border-black flex items-center justify-center text-lg font-semibold">
                  ₹
                </div>

                <p className="text-sm text-gray-500 mt-5">{item.range}</p>

                <h2 className="text-2xl font-bold text-[#111827] mt-3">
                  {item.amount}
                </h2>

                {/* STATUS */}
                <div className="mt-5">
                  <div className="relative w-fit px-4 py-2 rounded-xl border border-orange-400/40 bg-gradient-to-r from-orange-500 to-orange-400 text-xs font-semibold text-white shadow-[0_0_25px_rgba(255,140,0,0.55)] overflow-hidden">
                    <div className="absolute top-1 left-2 text-[8px] text-white/90 animate-pulse">
                      ✦
                    </div>

                    <div className="absolute bottom-1 right-2 text-[7px] text-yellow-100 animate-pulse">
                      ✧
                    </div>

                    <span className="relative z-10">Active Shipping Slab</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
