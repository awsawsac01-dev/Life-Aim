"use client";

import { DashboardSidebar } from "@/components/DashboardSidebar";

export default function Page() {
  const matchingIncome = [
    {
      doj: "16/05/2026",
      doa: "16/05/2026",
      username: "LA588550",
      name: "Basha",
      income: "₹240",
      level: "LEVEL 1",
      members: "8 Members",
      status: "Growing",
    },
    {
      doj: "14/05/2026",
      doa: "01/01/1900",
      username: "LA100001",
      name: "LIFE AIM MULTI TRADE",
      income: "₹4,080",
      level: "LEVEL 2",
      members: "42 Members",
      status: "High Growth",
    },
    {
      doj: "14/05/2026",
      doa: "15/05/2026",
      username: "LA183474",
      name: "SM Shafi",
      income: "₹3,600",
      level: "LEVEL 3",
      members: "28 Members",
      status: "Strong",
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
                ● Matching Reward Analytics
              </div>

              <h1 className="text-3xl md:text-4xl font-bold text-[#111827]">
                Matching Income
              </h1>

              <p className="text-sm text-gray-500 mt-2">
                Monitor MLM matching commissions and team reward performance
              </p>
            </div>

            <button className="h-11 px-5 rounded-xl bg-black text-white text-sm font-medium hover:opacity-90 transition-all w-fit">
              Export Report
            </button>
          </div>

          {/* FILTERS */}
          <div className="bg-white border border-black/5 rounded-2xl p-5 shadow-sm mb-6">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
              <input
                placeholder="Search Username"
                className="h-11 rounded-xl border  border-black  text-black  bg-white px-4 text-sm outline-none focus:border-black"
              />

              <input
                type="date"
                className="h-11 rounded-xl border  border-black  text-black  bg-white px-4 text-sm outline-none focus:border-black"
              />

              <input
                type="date"
                className="h-11 rounded-xl border border-black  text-black  bg-white px-4 text-sm outline-none focus:border-black"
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
                title: "Total Matching",
                value: "₹7.9K",
                icon: "💸",
                label: "Matching Rewards",
              },
              {
                title: "Active Members",
                value: "78",
                icon: "👥",
                label: "Growing Teams",
              },
              {
                title: "Levels Achieved",
                value: "14",
                icon: "⚡",
                label: "This Month",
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

                  <div className="w-12 h-12 rounded-xl border-2 text-black border-dashed border-black flex items-center justify-center text-lg">
                    {item.icon}
                  </div>
                </div>

                <div className="mt-5 relative w-fit px-4 py-2 rounded-xl border border-green-400/30 bg-gradient-to-r from-green-500 to-orange-500 text-xs font-semibold text-white shadow-[0_0_18px_rgba(34,197,94,0.35)] overflow-hidden">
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
                <p className="text-sm text-black/60">MLM Analytics</p>

                <h2 className="text-2xl font-bold text-black mt-4">
                  Matching
                  <br />
                  Overview
                </h2>
              </div>

              <button className="mt-6 h-10 px-5 rounded-xl bg-black text-white text-sm font-medium w-fit">
                Open
              </button>
            </div>
          </div>

          {/* MATCHING CARDS */}
          <div className="space-y-5">
            {matchingIncome.map((item, index) => (
              <div
                key={index}
                className="bg-white border border-black/5 rounded-3xl p-5 shadow-sm"
              >
                <div className="flex flex-col xl:flex-row gap-6">
                  {/* LEFT */}
                  <div className="xl:w-[280px]">
                    <div className="flex items-center gap-3 flex-wrap">
                      <div className="w-12 h-12 rounded-xl border-2 text-black border-dashed border-black flex items-center justify-center font-semibold">
                        {index + 1}
                      </div>

                      <div className="relative px-4 py-2 rounded-xl border border-green-400/30 bg-gradient-to-r from-green-500 to-orange-500 text-xs font-semibold text-white shadow-[0_0_18px_rgba(34,197,94,0.35)] overflow-hidden">
                        <div className="absolute top-1 left-2 text-[8px] animate-pulse">
                          ✦
                        </div>

                        <div className="absolute bottom-1 right-2 text-[7px] animate-pulse">
                          ✧
                        </div>

                        <span className="relative z-10">{item.level}</span>
                      </div>
                    </div>

                    <h2 className="text-2xl font-bold text-[#111827] mt-5">
                      {item.username}
                    </h2>

                    <p className="text-sm text-gray-500 mt-1">{item.name}</p>

                    <div className="mt-6">
                      <p className="text-xs uppercase text-gray-400 font-semibold">
                        Total Income
                      </p>

                      <h3 className="text-4xl font-bold text-green-600 mt-2">
                        {item.income}
                      </h3>
                    </div>
                  </div>

                  {/* CENTER */}
                  <div className="flex-1">
                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                      {[
                        {
                          label: "Date Of Joining",
                          value: item.doj,
                        },
                        {
                          label: "Activation Date",
                          value: item.doa,
                        },
                        {
                          label: "Team Members",
                          value: item.members,
                        },
                        {
                          label: "Current Level",
                          value: item.level,
                        },
                        {
                          label: "Matching Status",
                          value: item.status,
                        },
                        {
                          label: "Reward Income",
                          value: item.income,
                        },
                      ].map((card, idx) => (
                        <div
                          key={idx}
                          className="rounded-2xl border border-black/5 bg-[#fafafa] p-4"
                        >
                          <p className="text-xs uppercase text-gray-400 font-semibold">
                            {card.label}
                          </p>

                          <h3 className="text-sm font-semibold text-[#111827] mt-3 break-all">
                            {card.value}
                          </h3>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* RIGHT */}
                  <div className="xl:w-[220px] flex xl:flex-col gap-3">
                    <button className="flex-1 xl:flex-none h-11 px-5 rounded-xl bg-black text-white text-sm font-medium hover:opacity-90 transition-all">
                      View Income
                    </button>

                    <button className="flex-1 xl:flex-none h-11 px-5 rounded-xl border border-black/10 bg-white text-black text-sm font-medium hover:bg-black hover:text-white transition-all">
                      Team Details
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
                  Total Matching
                </p>

                <h3 className="text-3xl font-bold text-[#111827] mt-3">
                  ₹7,920
                </h3>
              </div>

              <div className="rounded-2xl bg-[#fafafa] border border-black/5 p-5">
                <p className="text-xs uppercase text-gray-400 font-semibold">
                  Active Teams
                </p>

                <h3 className="text-3xl font-bold text-orange-500 mt-3">78</h3>
              </div>

              <div className="rounded-2xl bg-[#fafafa] border border-black/5 p-5">
                <p className="text-xs uppercase text-gray-400 font-semibold">
                  Levels Achieved
                </p>

                <h3 className="text-3xl font-bold text-green-600 mt-3">14</h3>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
