"use client";

import { DashboardSidebar } from "@/components/DashboardSidebar";

export default function Page() {
  const payouts = [
    {
      id: 1,
      member: "LA183474",
      username: "SM Shafi",
      income: "46000.00",
      payout: "42780.00",
      admin: "2300.00",
      tds: "920.00",
      bank: "SBI",
      ifsc: "SBIN0002773",
      accno: "1234567899",
      status: "Paid",
    },
    {
      id: 2,
      member: "LA183474",
      username: "SM Shafi",
      income: "3600.00",
      payout: "3348.00",
      admin: "180.00",
      tds: "72.00",
      bank: "SBI",
      ifsc: "SBIN0002773",
      accno: "1234567899",
      status: "Paid",
    },
  ];

  return (
    <div className="flex min-h-screen bg-[#f4f5f7]">
      <DashboardSidebar role="owner" />

      <div className="flex-1 overflow-hidden">
        <div className="p-4 md:p-6">
          {/* HEADER */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 mb-6">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-black/10 bg-white text-xs font-medium text-gray-600 mb-4">
                ● Payout Settlement Center
              </div>

              <h1 className="text-3xl md:text-4xl font-bold text-[#111827]">
                Pending Payout
              </h1>

              <p className="text-sm text-gray-500 mt-2">
                Manage payout settlements and transfer approvals
              </p>
            </div>

            <button className="h-11 px-5 rounded-xl bg-black text-white text-sm font-medium hover:opacity-90 transition-all w-fit">
              Export Report
            </button>
          </div>

          {/* FILTERS */}
          <div className="bg-white border border-black/5 rounded-2xl p-5 shadow-sm mb-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <input
                type="date"
                className="h-11 rounded-xl border border-black  text-black   px-4 text-sm outline-none focus:border-black"
              />

              <input
                type="date"
                className="h-11 rounded-xl border border-black  text-black   px-4 text-sm outline-none focus:border-black"
              />

              <button className="h-11 rounded-xl bg-black text-white text-sm font-medium hover:opacity-90 transition-all">
                Search
              </button>
            </div>
          </div>

          {/* STATS */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 mb-6">
            {[
              {
                title: "Total Payout",
                value: "₹49,600",
                icon: "₹",
                label: "Successful Transfers",
              },
              {
                title: "Paid Members",
                value: "2,842",
                icon: "⚡",
                label: "Active Beneficiaries",
              },
              {
                title: "Total TDS",
                value: "₹992",
                icon: "%",
                label: "Government Tax",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white border border-black/5 rounded-2xl p-5 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500">{item.title}</p>

                    <h2 className="text-3xl font-bold text-[#111827] mt-2">
                      {item.value}
                    </h2>
                  </div>

                  <div className="w-12 h-12 rounded-xl border-2 border-dashed border-black text-black flex items-center justify-center text-lg">
                    {item.icon}
                  </div>
                </div>

                <div className="mt-5 relative w-fit px-4 py-2 rounded-xl border border-orange-400/40 bg-gradient-to-r from-orange-500 to-orange-400 text-xs font-semibold text-white shadow-[0_0_20px_rgba(255,140,0,0.45)] overflow-hidden">
                  <div className="absolute top-1 left-2 text-[8px] animate-pulse">
                    ✦
                  </div>

                  <div className="absolute bottom-1 right-2 text-[7px] animate-pulse">
                    ✧
                  </div>

                  <span className="relative z-10">{item.label}</span>
                </div>
              </div>
            ))}

            {/* ANALYTICS */}
            <div className="rounded-2xl border-2 border-dashed border-black bg-transparent p-5 flex flex-col justify-between">
              <div>
                <p className="text-sm text-black/60">Analytics</p>

                <h2 className="text-2xl font-bold text-black mt-4">
                  Paid
                  <br />
                  Payouts
                </h2>
              </div>

              <button className="mt-6 h-10 px-5 rounded-xl bg-black text-white text-sm font-medium w-fit">
                Overview
              </button>
            </div>
          </div>

          {/* PAYOUT CARDS */}
          <div className="space-y-5">
            {payouts.map((item) => (
              <div
                key={item.id}
                className="bg-white border border-black/5 rounded-3xl p-5 shadow-sm"
              >
                <div className="flex flex-col xl:flex-row gap-6">
                  {/* LEFT */}
                  <div className="xl:w-[280px]">
                    <div className="flex items-center gap-3 flex-wrap">
                      <div className="w-12 h-12 rounded-xl text-black border-2 border-dashed border-black flex items-center justify-center font-semibold">
                        {item.id}
                      </div>

                      <div className="relative px-4 py-2 rounded-xl border border-orange-400/40 bg-gradient-to-r from-orange-500 to-orange-400 text-xs font-semibold text-white shadow-[0_0_18px_rgba(255,140,0,0.45)] overflow-hidden">
                        <div className="absolute top-1 left-2 text-[8px] animate-pulse">
                          ✦
                        </div>

                        <div className="absolute bottom-1 right-2 text-[7px] animate-pulse">
                          ✧
                        </div>

                        <span className="relative z-10">{item.status}</span>
                      </div>
                    </div>

                    <h2 className="text-2xl font-bold text-[#111827] mt-5">
                      {item.member}
                    </h2>

                    <p className="text-sm text-gray-500 mt-1">
                      {item.username}
                    </p>

                    <div className="mt-6">
                      <p className="text-xs uppercase text-gray-400 font-semibold">
                        Final PayOut
                      </p>

                      <h3 className="text-4xl font-bold text-green-600 mt-2">
                        ₹{item.payout}
                      </h3>
                    </div>
                  </div>

                  {/* CENTER */}
                  <div className="flex-1">
                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                      {[
                        {
                          label: "Total Income",
                          value: `₹${item.income}`,
                          color: "text-black",
                        },
                        {
                          label: "Admin Charge",
                          value: `₹${item.admin}`,
                          color: "text-orange-500",
                        },
                        {
                          label: "TDS",
                          value: `₹${item.tds}`,
                          color: "text-red-500",
                        },
                        {
                          label: "Bank",
                          value: item.bank,
                          color: "text-black",
                        },
                        {
                          label: "IFSC",
                          value: item.ifsc,
                          color: "text-black",
                        },
                        {
                          label: "Account No",
                          value: item.accno,
                          color: "text-black",
                        },
                      ].map((card, idx) => (
                        <div
                          key={idx}
                          className="rounded-2xl border border-black/5 bg-[#fafafa] p-4"
                        >
                          <p className="text-xs uppercase text-gray-400 font-semibold">
                            {card.label}
                          </p>

                          <h3
                            className={`text-sm font-semibold mt-3 break-all ${card.color}`}
                          >
                            {card.value}
                          </h3>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* RIGHT */}
                  <div className="xl:w-[240px] space-y-4">
                    <div className="rounded-2xl border border-black/5 bg-[#fafafa] p-4">
                      <p className="text-xs uppercase text-gray-400 font-semibold">
                        Enter UTR Number
                      </p>

                      <input
                        placeholder="Enter UTR"
                        className="w-full h-11 rounded-xl border border-black/10 bg-white px-4 mt-3 text-sm outline-none focus:border-black"
                      />
                    </div>

                    <button className="w-full h-11 rounded-xl bg-black text-white text-sm font-medium hover:opacity-90 transition-all">
                      Mark As Paid
                    </button>

                    <button className="w-full h-11 rounded-xl border border-black/10 bg-white text-black text-sm font-medium hover:bg-black hover:text-white transition-all">
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* SUMMARY */}
          <div className="mt-6 rounded-3xl border-2 border-dashed border-black bg-white p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="rounded-2xl bg-[#fafafa] border border-black/5 p-5">
                <p className="text-xs uppercase text-gray-400 font-semibold">
                  Total Income
                </p>

                <h3 className="text-3xl font-bold text-[#111827] mt-3">
                  ₹49,600
                </h3>
              </div>

              <div className="rounded-2xl bg-[#fafafa] border border-black/5 p-5">
                <p className="text-xs uppercase text-gray-400 font-semibold">
                  Total Charges
                </p>

                <h3 className="text-3xl font-bold text-orange-500 mt-3">
                  ₹2,480
                </h3>
              </div>

              <div className="rounded-2xl bg-[#fafafa] border border-black/5 p-5">
                <p className="text-xs uppercase text-gray-400 font-semibold">
                  Final Payout
                </p>

                <h3 className="text-3xl font-bold text-green-600 mt-3">
                  ₹46,128
                </h3>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
