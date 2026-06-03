"use client";

import { DashboardSidebar } from "@/components/DashboardSidebar";

export default function Page() {
  return (
    <div className="flex min-h-screen bg-[#f4f5f7]">
      <DashboardSidebar role="owner" />

      <div className="flex-1 overflow-hidden">
        <div className="p-4 md:p-6">
          {/* TOP */}
          <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-5 mb-6">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-black/10 bg-white text-xs font-medium text-gray-600 mb-4">
                ● MLM Charge Configuration
              </div>

              <h1 className="text-3xl md:text-4xl font-bold text-[#111827]">
                Set Admin Charges
              </h1>

              <p className="text-sm text-gray-500 mt-3">
                Configure MLM admin commission and TDS percentage settings
              </p>
            </div>

            <button className="h-11 px-5 rounded-xl bg-black text-white text-sm font-medium hover:opacity-90 transition-all w-fit">
              Save Settings
            </button>
          </div>

          {/* SEARCH */}
          <div className="bg-white border border-black/5 rounded-2xl p-5 shadow-sm mb-6">
            <div className="flex flex-col lg:flex-row gap-4">
              <input
                placeholder="Search charge settings..."
                className="flex-1 h-11 rounded-xl border border-black/10 bg-white px-4 text-sm text-black placeholder:text-gray-500 outline-none focus:border-black"
              />

              <button className="h-11 px-6 rounded-xl bg-black text-white text-sm font-medium hover:opacity-90 transition-all">
                Search
              </button>
            </div>
          </div>

          {/* STATS */}
          <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-4 gap-5 mb-6">
            {/* CARD */}
            <div className="bg-white border border-black/5 rounded-2xl p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Admin Charges</p>

                  <h2 className="text-3xl font-bold text-[#111827] mt-2">5%</h2>
                </div>

                <div className="w-12 h-12 rounded-xl border-2 border-dashed border-black flex items-center justify-center text-lg">
                  %
                </div>
              </div>

              <div className="mt-5 relative w-fit px-4 py-2 rounded-xl border border-orange-400/40 bg-gradient-to-r from-orange-500 to-orange-400 text-xs font-semibold text-white shadow-[0_0_20px_rgba(255,140,0,0.45)] overflow-hidden">
                <div className="absolute top-1 left-2 text-[8px] animate-pulse">
                  ✦
                </div>

                <div className="absolute bottom-1 right-2 text-[7px] animate-pulse">
                  ✧
                </div>

                <span className="relative z-10">Current Charge</span>
              </div>
            </div>

            {/* CARD */}
            <div className="bg-white border border-black/5 rounded-2xl p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">TDS Percentage</p>

                  <h2 className="text-3xl font-bold text-[#111827] mt-2">2%</h2>
                </div>

                <div className="w-12 h-12 rounded-xl border-2 border-dashed border-black flex items-center justify-center text-lg">
                  ₹
                </div>
              </div>

              <div className="mt-5 relative w-fit px-4 py-2 rounded-xl border border-orange-400/40 bg-gradient-to-r from-orange-500 to-orange-400 text-xs font-semibold text-white shadow-[0_0_20px_rgba(255,140,0,0.45)] overflow-hidden">
                <div className="absolute top-1 left-2 text-[8px] animate-pulse">
                  ✦
                </div>

                <div className="absolute bottom-1 right-2 text-[7px] animate-pulse">
                  ✧
                </div>

                <span className="relative z-10">Government Tax</span>
              </div>
            </div>

            {/* CARD */}
            <div className="bg-white border border-black/5 rounded-2xl p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Active Settings</p>

                  <h2 className="text-3xl font-bold text-[#111827] mt-2">
                    Live
                  </h2>
                </div>

                <div className="w-12 h-12 rounded-xl border-2 border-dashed border-black flex items-center justify-center text-lg">
                  ⚡
                </div>
              </div>

              <div className="mt-5 relative w-fit px-4 py-2 rounded-xl border border-orange-400/40 bg-gradient-to-r from-orange-500 to-orange-400 text-xs font-semibold text-white shadow-[0_0_20px_rgba(255,140,0,0.45)] overflow-hidden">
                <div className="absolute top-1 left-2 text-[8px] animate-pulse">
                  ✦
                </div>

                <div className="absolute bottom-1 right-2 text-[7px] animate-pulse">
                  ✧
                </div>

                <span className="relative z-10">Real Time Applied</span>
              </div>
            </div>

            {/* CARD */}
            <div className="rounded-2xl border-2 border-dashed border-black bg-transparent p-5 flex flex-col justify-between">
              <div>
                <p className="text-sm text-black/60">Charge Analytics</p>

                <h2 className="text-2xl font-bold text-black mt-4 leading-tight">
                  Charge
                  <br />
                  Control
                </h2>
              </div>

              <button className="mt-6 h-10 px-5 rounded-xl bg-black text-white text-sm font-medium hover:opacity-90 transition-all w-fit">
                Manage
              </button>
            </div>
          </div>

          {/* MAIN GRID */}
          <div className="grid grid-cols-1 2xl:grid-cols-[1fr_380px] gap-6">
            {/* SETTINGS FORM */}
            <div className="bg-white border border-black/5 rounded-3xl p-5 shadow-sm">
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-[#111827]">
                  Admin Charge Settings
                </h2>

                <p className="text-sm text-gray-500 mt-2">
                  Update MLM payout deduction settings and admin charges
                </p>
              </div>

              <div className="space-y-5">
                {/* ADMIN CHARGE */}
                <div className="rounded-2xl border border-black/5 bg-[#fafafa] p-5">
                  <div className="flex flex-col lg:flex-row lg:items-center gap-5">
                    <div className="lg:w-[260px]">
                      <h3 className="text-lg font-semibold text-[#111827]">
                        Admin Charges (%)
                      </h3>

                      <p className="text-sm text-gray-500 mt-1">
                        MLM commission deduction percentage
                      </p>
                    </div>

                    <div className="flex-1 relative">
                      <input
                        defaultValue="5.00"
                        className="w-full h-12 rounded-xl border border-black/10 bg-white px-4 pr-14 text-lg font-semibold text-black outline-none focus:border-black"
                      />

                      <div className="absolute right-5 top-1/2 -translate-y-1/2 text-lg font-bold text-orange-500">
                        %
                      </div>
                    </div>
                  </div>
                </div>

                {/* TDS */}
                <div className="rounded-2xl border border-black/5 bg-[#fafafa] p-5">
                  <div className="flex flex-col lg:flex-row lg:items-center gap-5">
                    <div className="lg:w-[260px]">
                      <h3 className="text-lg font-semibold text-[#111827]">
                        TDS Percentage (%)
                      </h3>

                      <p className="text-sm text-gray-500 mt-1">
                        Government tax deduction percentage
                      </p>
                    </div>

                    <div className="flex-1 relative">
                      <input
                        defaultValue="2.00"
                        className="w-full h-12 rounded-xl border border-black/10 bg-white px-4 pr-14 text-lg font-semibold text-black outline-none focus:border-black"
                      />

                      <div className="absolute right-5 top-1/2 -translate-y-1/2 text-lg font-bold text-orange-500">
                        %
                      </div>
                    </div>
                  </div>
                </div>

                {/* BUTTONS */}
                <div className="flex flex-col sm:flex-row gap-4 pt-2">
                  <button className="h-12 px-6 rounded-xl bg-black text-white text-sm font-medium hover:opacity-90 transition-all">
                    Update Charges
                  </button>

                  <button className="h-12 px-6 rounded-xl border border-black/10 bg-white text-black text-sm font-medium hover:bg-black hover:text-white transition-all">
                    Reset Settings
                  </button>
                </div>
              </div>
            </div>

            {/* SIDE PANEL */}
            <div className="space-y-5">
              {/* PREVIEW */}
              <div className="rounded-3xl border-2 border-dashed border-black bg-transparent p-5">
                <p className="text-sm text-black/60">Live Preview</p>

                <h2 className="text-2xl font-bold text-black mt-4">
                  Charge Summary
                </h2>

                <div className="mt-6 space-y-4">
                  <div className="rounded-2xl bg-white border border-black/5 p-5">
                    <p className="text-sm text-gray-500">Admin Charge</p>

                    <h3 className="text-3xl font-bold text-[#111827] mt-2">
                      5%
                    </h3>
                  </div>

                  <div className="rounded-2xl bg-white border border-black/5 p-5">
                    <p className="text-sm text-gray-500">TDS Deduction</p>

                    <h3 className="text-3xl font-bold text-[#111827] mt-2">
                      2%
                    </h3>
                  </div>

                  <div className="rounded-2xl bg-white border border-black/5 p-5">
                    <p className="text-sm text-gray-500">Final PayOut Ratio</p>

                    <h3 className="text-3xl font-bold text-[#111827] mt-2">
                      93%
                    </h3>

                    <div className="mt-4 w-full h-3 rounded-full bg-gray-200 overflow-hidden">
                      <div className="w-[93%] h-full bg-black rounded-full" />
                    </div>
                  </div>
                </div>

                <button className="mt-6 h-11 px-6 rounded-xl bg-black text-white text-sm font-medium hover:opacity-90 transition-all w-full">
                  Apply Changes
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
