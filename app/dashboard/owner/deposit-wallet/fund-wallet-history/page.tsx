"use client";

import { DashboardSidebar } from "@/components/DashboardSidebar";

export default function Page() {
  const history = [
    {
      member: "LA100001",
      date: "14/06/2026",
      description: "Testing",
      credit: "50000000.00",
      debit: "0.00",
      type: "Credit",
    },
    {
      member: "LA183474",
      date: "15/06/2026",
      description: "Royalty Bonus",
      credit: "750000.00",
      debit: "0.00",
      type: "Credit",
    },
    {
      member: "LA147344",
      date: "16/06/2026",
      description: "Wallet Deduction",
      credit: "0.00",
      debit: "120000.00",
      type: "Debit",
    },
  ];

  return (
    <div className="flex min-h-screen bg-[#f4f5f7]">
      <DashboardSidebar role="owner" />

      <div className="flex-1 overflow-hidden">
        <div className="p-4 md:p-6">
          {/* TOP */}
          <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-5 mb-6">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-black/10 bg-white text-xs font-medium text-gray-600 mb-4">
                ● Wallet Transaction Monitoring
              </div>

              <h1 className="text-3xl md:text-4xl font-bold text-[#111827]">
                Fund Wallet History
              </h1>

              <p className="text-sm text-gray-500 mt-3">
                Monitor MLM wallet credits, debits and transaction history
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button className="h-11 px-5 rounded-xl border border-black/10 bg-white text-black text-sm font-medium hover:bg-black hover:text-white transition-all">
                Export
              </button>

              <button className="h-11 px-5 rounded-xl bg-black text-white text-sm font-medium hover:opacity-90 transition-all">
                Wallet Reports
              </button>
            </div>
          </div>

          {/* SEARCH */}
          <div className="bg-white border border-black/5 rounded-2xl p-5 shadow-sm mb-6">
            <div className="flex flex-col lg:flex-row gap-4">
              <input
                placeholder="Search member ID or description"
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
                  <p className="text-sm text-gray-500">Total Credits</p>

                  <h2 className="text-3xl font-bold text-[#111827] mt-2">
                    ₹5Cr
                  </h2>
                </div>

                <div className="w-12 h-12 rounded-xl border-2 border-dashed border-black flex text-black items-center justify-center text-lg">
                  ↑
                </div>
              </div>

              <div className="mt-5 relative w-fit px-4 py-2 rounded-xl border border-orange-400/40 bg-gradient-to-r from-orange-500 to-orange-400 text-xs font-semibold text-white shadow-[0_0_20px_rgba(255,140,0,0.45)] overflow-hidden">
                <div className="absolute top-1 left-2 text-[8px] animate-pulse">
                  ✦
                </div>

                <div className="absolute bottom-1 right-2 text-[7px] animate-pulse">
                  ✧
                </div>

                <span className="relative z-10">Wallet Credited</span>
              </div>
            </div>

            {/* CARD */}
            <div className="bg-white border border-black/5 rounded-2xl p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Total Debits</p>

                  <h2 className="text-3xl font-bold text-[#111827] mt-2">
                    ₹12L
                  </h2>
                </div>

                <div className="w-12 h-12 rounded-xl border-2 border-dashed border-black text-black flex items-center justify-center text-lg">
                  ↓
                </div>
              </div>

              <div className="mt-5 relative w-fit px-4 py-2 rounded-xl border border-orange-400/40 bg-gradient-to-r from-orange-500 to-orange-400 text-xs font-semibold text-white shadow-[0_0_20px_rgba(255,140,0,0.45)] overflow-hidden">
                <div className="absolute top-1 left-2 text-[8px] animate-pulse">
                  ✦
                </div>

                <div className="absolute bottom-1 right-2 text-[7px] animate-pulse">
                  ✧
                </div>

                <span className="relative z-10">Wallet Deducted</span>
              </div>
            </div>

            {/* CARD */}
            <div className="bg-white border border-black/5 rounded-2xl p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Transactions</p>

                  <h2 className="text-3xl font-bold text-[#111827] mt-2">
                    12,480
                  </h2>
                </div>

                <div className="w-12 h-12 rounded-xl border-2 border-dashed border-black text-black flex items-center justify-center text-lg">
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

                <span className="relative z-10">Successful Operations</span>
              </div>
            </div>

            {/* CARD */}
            <div className="rounded-2xl border-2 border-dashed border-black bg-transparent p-5 flex flex-col justify-between">
              <div>
                <p className="text-sm text-black/60">Wallet Analytics</p>

                <h2 className="text-2xl font-bold text-black mt-4 leading-tight">
                  Fund
                  <br />
                  Reports
                </h2>
              </div>

              <button className="mt-6 h-10 px-5 rounded-xl bg-black text-white text-sm font-medium hover:opacity-90 transition-all w-fit">
                Overview
              </button>
            </div>
          </div>

          {/* HISTORY LIST */}
          <div className="space-y-5">
            {history.map((item, index) => (
              <div
                key={index}
                className="bg-white border border-black/5 rounded-3xl p-5 shadow-sm"
              >
                <div className="flex flex-col 2xl:flex-row gap-6">
                  {/* LEFT */}
                  <div className="flex items-start gap-4 min-w-[280px]">
                    <div className="w-12 h-12 rounded-xl border-2 text-black border-dashed border-black flex items-center justify-center text-sm font-semibold shrink-0">
                      {index + 1}
                    </div>

                    <div>
                      <div className="flex items-center gap-3 flex-wrap">
                        <h3 className="text-xl font-semibold text-[#111827]">
                          {item.member}
                        </h3>

                        <div className="relative w-fit px-4 py-2 rounded-xl border border-orange-400/40 bg-gradient-to-r from-orange-500 to-orange-400 text-xs font-semibold text-white shadow-[0_0_20px_rgba(255,140,0,0.45)] overflow-hidden">
                          <div className="absolute top-1 left-2 text-[8px] animate-pulse">
                            ✦
                          </div>

                          <div className="absolute bottom-1 right-2 text-[7px] animate-pulse">
                            ✧
                          </div>

                          <span className="relative z-10">{item.type}</span>
                        </div>
                      </div>

                      <p className="text-sm text-gray-500 mt-2">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  {/* DETAILS */}
                  <div className="flex-1 grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="rounded-2xl border border-black/5 bg-[#fafafa] p-4">
                      <p className="text-xs uppercase text-gray-400 font-semibold">
                        Credit
                      </p>

                      <h3 className="text-lg font-bold text-green-600 mt-3 break-all">
                        ₹{item.credit}
                      </h3>
                    </div>

                    <div className="rounded-2xl border border-black/5 bg-[#fafafa] p-4">
                      <p className="text-xs uppercase text-gray-400 font-semibold">
                        Debit
                      </p>

                      <h3 className="text-lg font-bold text-red-500 mt-3 break-all">
                        ₹{item.debit}
                      </h3>
                    </div>

                    <div className="rounded-2xl border border-black/5 bg-[#fafafa] p-4">
                      <p className="text-xs uppercase text-gray-400 font-semibold">
                        Transaction Date
                      </p>

                      <h3 className="text-sm font-semibold text-[#111827] mt-3">
                        {item.date}
                      </h3>
                    </div>

                    <div className="rounded-2xl border border-black/5 bg-[#fafafa] p-4">
                      <p className="text-xs uppercase text-gray-400 font-semibold">
                        Wallet Action
                      </p>

                      <h3 className="text-sm font-semibold text-[#111827] mt-3">
                        {item.type} Operation
                      </h3>
                    </div>
                  </div>

                  {/* BUTTONS */}
                  <div className="flex flex-row 2xl:flex-col gap-3">
                    <button className="h-11 px-5 rounded-xl bg-black text-white text-sm font-medium hover:opacity-90 transition-all">
                      View
                    </button>

                    <button className="h-11 px-5 rounded-xl border border-black/10 bg-white text-black text-sm font-medium hover:bg-black hover:text-white transition-all">
                      Details
                    </button>
                  </div>
                </div>
              </div>
            ))}

            {/* TOTAL CARD */}
            <div className="rounded-3xl border-2 border-dashed border-black bg-white p-6">
              <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-6">
                <div>
                  <p className="text-sm text-gray-500">Wallet Summary</p>

                  <h2 className="text-3xl font-bold text-[#111827] mt-2">
                    Grand Total
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="rounded-2xl bg-[#fafafa] border border-black/5 p-5">
                    <p className="text-xs uppercase text-gray-400 font-semibold">
                      Total Credit
                    </p>

                    <h3 className="text-2xl font-bold text-green-600 mt-3">
                      ₹50,870,000
                    </h3>
                  </div>

                  <div className="rounded-2xl bg-[#fafafa] border border-black/5 p-5">
                    <p className="text-xs uppercase text-gray-400 font-semibold">
                      Total Debit
                    </p>

                    <h3 className="text-2xl font-bold text-red-500 mt-3">
                      ₹120,000
                    </h3>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
