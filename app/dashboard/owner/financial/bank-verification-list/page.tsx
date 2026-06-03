"use client";

import { DashboardSidebar } from "@/components/DashboardSidebar";

export default function Page() {
  const payouts = [
    {
      username: "LA183474",
      name: "SM Shafi",
      mobile: "9110793183",
      pan: "REF23457AS",
      bank: "SBI",
      ifsc: "SBIN0002773",
      accno: "1234567899",
      holder: "9110793183@ybl",
      branch: "PAKALA",
      income: "46000.00",
      admin: "2300.00",
      tds: "920.00",
      payout: "42780.00",
      status: "Verified",
    },
    {
      username: "LA183474",
      name: "SM Shafi",
      mobile: "9110793183",
      pan: "REF23457AS",
      bank: "SBI",
      ifsc: "SBIN0002773",
      accno: "1234567899",
      holder: "9110793183@ybl",
      branch: "PAKALA",
      income: "3600.00",
      admin: "180.00",
      tds: "72.00",
      payout: "3348.00",
      status: "Approved",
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
                ● Bank Verification Monitoring
              </div>

              <h1 className="text-3xl md:text-4xl font-bold text-[#111827]">
                Bank Verification List
              </h1>

              <p className="text-sm text-gray-500 mt-3">
                Verify MLM payout bank accounts and member payment details
              </p>
            </div>

            <button className="h-11 px-5 rounded-xl bg-black text-white text-sm font-medium hover:opacity-90 transition-all w-fit">
              Export To Excel
            </button>
          </div>

          {/* FILTERS */}
          <div className="bg-white border border-black/5 rounded-2xl p-5 shadow-sm mb-6">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-[1fr_1fr_auto] gap-4">
              <div>
                <label className="text-sm font-semibold text-[#111827] block mb-3">
                  From Date
                </label>

                <input
                  type="date"
                  className="w-full h-11 rounded-xl border border-black/10 bg-white px-4 text-sm text-black outline-none focus:border-black"
                />
              </div>

              <div>
                <label className="text-sm font-semibold text-[#111827] block mb-3">
                  To Date
                </label>

                <input
                  type="date"
                  className="w-full h-11 rounded-xl border border-black/10 bg-white px-4 text-sm text-black outline-none focus:border-black"
                />
              </div>

              <div className="flex items-end">
                <button className="w-full xl:w-auto h-11 px-6 rounded-xl bg-black text-white text-sm font-medium hover:opacity-90 transition-all">
                  Search
                </button>
              </div>
            </div>
          </div>

          {/* STATS */}
          <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-4 gap-5 mb-6">
            {/* CARD */}
            <div className="bg-white border border-black/5 rounded-2xl p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Total PayOut</p>

                  <h2 className="text-3xl font-bold text-[#111827] mt-2">
                    ₹46,128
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

                <span className="relative z-10">Verified Transfers</span>
              </div>
            </div>

            {/* CARD */}
            <div className="bg-white border border-black/5 rounded-2xl p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Active Accounts</p>

                  <h2 className="text-3xl font-bold text-[#111827] mt-2">
                    2,842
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

                <span className="relative z-10">Verified Members</span>
              </div>
            </div>

            {/* CARD */}
            <div className="bg-white border border-black/5 rounded-2xl p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Total TDS</p>

                  <h2 className="text-3xl font-bold text-[#111827] mt-2">
                    ₹992
                  </h2>
                </div>

                <div className="w-12 h-12 rounded-xl border-2 border-dashed border-black text-black flex items-center justify-center text-lg">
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

                <span className="relative z-10">Tax Deducted</span>
              </div>
            </div>

            {/* CARD */}
            <div className="rounded-2xl border-2 border-dashed border-black bg-transparent p-5 flex flex-col justify-between">
              <div>
                <p className="text-sm text-black/60">Verification Analytics</p>

                <h2 className="text-2xl font-bold text-black mt-4 leading-tight">
                  Bank
                  <br />
                  Verification
                </h2>
              </div>

              <button className="mt-6 h-10 px-5 rounded-xl bg-black text-white text-sm font-medium hover:opacity-90 transition-all w-fit">
                Overview
              </button>
            </div>
          </div>

          {/* PAYOUT LIST */}
          <div className="space-y-5">
            {payouts.map((item, index) => (
              <div
                key={index}
                className="bg-white border border-black/5 rounded-3xl p-5 shadow-sm"
              >
                <div className="flex flex-col 2xl:flex-row gap-6">
                  {/* LEFT */}
                  <div className="flex items-start gap-4 min-w-[300px]">
                    <div className="w-12 h-12 rounded-xl border-2 text-black border-dashed border-black flex items-center justify-center text-sm font-semibold shrink-0">
                      {index + 1}
                    </div>

                    <div>
                      <div className="flex items-center gap-3 flex-wrap">
                        <h3 className="text-xl font-semibold text-[#111827]">
                          {item.username}
                        </h3>

                        <div className="relative w-fit px-4 py-2 rounded-xl border border-orange-400/40 bg-gradient-to-r from-orange-500 to-orange-400 text-xs font-semibold text-white shadow-[0_0_20px_rgba(255,140,0,0.45)] overflow-hidden">
                          <div className="absolute top-1 left-2 text-[8px] animate-pulse">
                            ✦
                          </div>

                          <div className="absolute bottom-1 right-2 text-[7px] animate-pulse">
                            ✧
                          </div>

                          <span className="relative z-10">{item.status}</span>
                        </div>
                      </div>

                      <p className="text-sm text-gray-500 mt-2">{item.name}</p>

                      <h2 className="text-3xl font-bold text-[#111827] mt-4">
                        ₹{item.payout}
                      </h2>
                    </div>
                  </div>

                  {/* DETAILS */}
                  <div className="flex-1 grid grid-cols-1 md:grid-cols-3 xl:grid-cols-5 gap-4">
                    <div className="rounded-2xl border border-black/5 bg-[#fafafa] p-4">
                      <p className="text-xs uppercase text-gray-400 font-semibold">
                        Bank
                      </p>

                      <h3 className="text-sm font-semibold text-[#111827] mt-3">
                        {item.bank}
                      </h3>
                    </div>

                    <div className="rounded-2xl border border-black/5 bg-[#fafafa] p-4">
                      <p className="text-xs uppercase text-gray-400 font-semibold">
                        IFSC
                      </p>

                      <h3 className="text-sm font-semibold text-[#111827] mt-3 break-all">
                        {item.ifsc}
                      </h3>
                    </div>

                    <div className="rounded-2xl border border-black/5 bg-[#fafafa] p-4">
                      <p className="text-xs uppercase text-gray-400 font-semibold">
                        Account No
                      </p>

                      <h3 className="text-sm font-semibold text-[#111827] mt-3 break-all">
                        {item.accno}
                      </h3>
                    </div>

                    <div className="rounded-2xl border border-black/5 bg-[#fafafa] p-4">
                      <p className="text-xs uppercase text-gray-400 font-semibold">
                        Admin Charge
                      </p>

                      <h3 className="text-sm font-semibold text-orange-500 mt-3">
                        ₹{item.admin}
                      </h3>
                    </div>

                    <div className="rounded-2xl border border-black/5 bg-[#fafafa] p-4">
                      <p className="text-xs uppercase text-gray-400 font-semibold">
                        TDS
                      </p>

                      <h3 className="text-sm font-semibold text-red-500 mt-3">
                        ₹{item.tds}
                      </h3>
                    </div>
                  </div>

                  {/* SIDE */}
                  <div className="w-full 2xl:w-[240px] space-y-4">
                    <div className="rounded-2xl border border-black/5 bg-[#fafafa] p-4">
                      <p className="text-xs uppercase text-gray-400 font-semibold">
                        Total Income
                      </p>

                      <h3 className="text-xl font-bold text-[#111827] mt-3">
                        ₹{item.income}
                      </h3>
                    </div>

                    <div className="rounded-2xl border border-black/5 bg-[#fafafa] p-4">
                      <p className="text-xs uppercase text-gray-400 font-semibold">
                        PAN Number
                      </p>

                      <h3 className="text-sm font-semibold text-[#111827] mt-3">
                        {item.pan}
                      </h3>
                    </div>
                  </div>

                  {/* BUTTONS */}
                  <div className="flex flex-row 2xl:flex-col gap-3">
                    <button className="h-11 px-5 rounded-xl bg-black text-white text-sm font-medium hover:opacity-90 transition-all">
                      Verify
                    </button>

                    <button className="h-11 px-5 rounded-xl border border-black/10 bg-white text-black text-sm font-medium hover:bg-black hover:text-white transition-all">
                      Details
                    </button>
                  </div>
                </div>
              </div>
            ))}

            {/* TOTAL */}
            <div className="rounded-3xl border-2 border-dashed border-black bg-white p-6">
              <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-6">
                <div>
                  <p className="text-sm text-gray-500">Final Settlement</p>

                  <h2 className="text-3xl font-bold text-[#111827] mt-2">
                    Total PayOut Summary
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="rounded-2xl bg-[#fafafa] border border-black/5 p-5">
                    <p className="text-xs uppercase text-gray-400 font-semibold">
                      Total Income
                    </p>

                    <h3 className="text-2xl font-bold text-[#111827] mt-3">
                      ₹49,600
                    </h3>
                  </div>

                  <div className="rounded-2xl bg-[#fafafa] border border-black/5 p-5">
                    <p className="text-xs uppercase text-gray-400 font-semibold">
                      Total Charges
                    </p>

                    <h3 className="text-2xl font-bold text-orange-500 mt-3">
                      ₹2,480
                    </h3>
                  </div>

                  <div className="rounded-2xl bg-[#fafafa] border border-black/5 p-5">
                    <p className="text-xs uppercase text-gray-400 font-semibold">
                      Final PayOut
                    </p>

                    <h3 className="text-2xl font-bold text-green-600 mt-3">
                      ₹46,128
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
