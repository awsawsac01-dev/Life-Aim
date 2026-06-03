"use client";

import { DashboardSidebar } from "@/components/DashboardSidebar";

export default function Page() {
  const sponsors = [
    {
      doj: "14/05/2026",
      doa: "01/01/1900",
      username: "LA100001",
      name: "LIFE AIM MULTI TRADE",
      income: "₹1,920",
      reward: "MATCHING",
      team: "12 Members",
    },
    {
      doj: "15/05/2026",
      doa: "16/05/2026",
      username: "LA183474",
      name: "SM Shafi",
      income: "₹12,400",
      reward: "GOLD",
      team: "48 Members",
    },
    {
      doj: "16/05/2026",
      doa: "18/05/2026",
      username: "LA147344",
      name: "Siddiq",
      income: "₹7,800",
      reward: "SILVER",
      team: "26 Members",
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
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-black/10 bg-white text-xs text-gray-600 font-medium mb-4">
                ● Sponsor Matching Analytics
              </div>

              <h1 className="text-3xl md:text-4xl font-bold text-[#111827]">
                Sponsor Matching Income
              </h1>

              <p className="text-sm text-gray-500 mt-2">
                Monitor sponsor rewards and matching commissions
              </p>
            </div>

            <button className="h-11 px-5 rounded-xl bg-black text-white text-sm font-medium hover:opacity-90 transition-all w-fit">
              Export Report
            </button>
          </div>

          {/* FILTERS */}
          <div className="bg-white border border-black/5 rounded-2xl p-5 mb-6">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
              <input
                placeholder="Search username..."
                className="h-11 rounded-xl border  border-black  text-black  bg-white px-4 text-sm outline-none focus:border-black"
              />

              <input
                type="date"
                className="h-11 rounded-xl border border-black  text-black  bg-white px-4 text-sm outline-none focus:border-black"
              />

              <input
                type="date"
                className="h-11 rounded-xl border  border-black  text-black bg-white px-4 text-sm outline-none focus:border-black"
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
                title: "Matching Income",
                value: "₹22K",
                icon: "💰",
                label: "Sponsor Rewards",
              },
              {
                title: "Active Sponsors",
                value: "186",
                icon: "👥",
                label: "Team Leaders",
              },
              {
                title: "Team Matching",
                value: "+74",
                icon: "⚡",
                label: "This Week",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white border border-black/5 rounded-2xl p-5"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500">{item.title}</p>

                    <h2 className="text-3xl font-bold text-[#111827] mt-2">
                      {item.value}
                    </h2>
                  </div>

                  <div className="w-11 h-11 rounded-xl border-2 border-dashed border-black flex items-center justify-center">
                    {item.icon}
                  </div>
                </div>

                <p className="text-xs text-gray-500 mt-5">{item.label}</p>
              </div>
            ))}

            {/* ANALYTICS */}
            <div className="rounded-2xl border-2 border-dashed border-black bg-white p-5 flex flex-col justify-between">
              <div>
                <p className="text-sm text-gray-500">MLM Analytics</p>

                <h2 className="text-2xl font-bold text-black mt-4">
                  Sponsor Overview
                </h2>
              </div>

              <button className="mt-6 h-10 px-5 rounded-xl bg-black text-white text-sm font-medium w-fit">
                Open
              </button>
            </div>
          </div>

          {/* CARDS */}
          <div className="space-y-5">
            {sponsors.map((item, index) => (
              <div
                key={index}
                className="bg-white border border-black/5 rounded-3xl p-5"
              >
                <div className="flex flex-col xl:flex-row gap-6">
                  {/* LEFT */}
                  <div className="xl:w-[250px]">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-xl border-2 text-black border-dashed border-black flex items-center justify-center font-semibold">
                        {index + 1}
                      </div>

                      <div className="px-4 h-10 rounded-xl bg-black text-white text-sm font-medium flex items-center">
                        {item.reward}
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

                      <h3 className="text-4xl font-bold text-[#111827] mt-2">
                        {item.income}
                      </h3>
                    </div>
                  </div>

                  {/* DETAILS */}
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
                          label: "Reward Type",
                          value: item.reward,
                        },
                        {
                          label: "Team Members",
                          value: item.team,
                        },
                        {
                          label: "Sponsor Income",
                          value: item.income,
                        },
                        {
                          label: "Username",
                          value: item.username,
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

                  {/* ACTIONS */}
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
              <div className="rounded-2xl border border-black/5 bg-[#fafafa] p-5">
                <p className="text-xs uppercase text-gray-400 font-semibold">
                  Total Matching
                </p>

                <h3 className="text-3xl font-bold text-[#111827] mt-3">
                  ₹22,120
                </h3>
              </div>

              <div className="rounded-2xl border border-black/5 bg-[#fafafa] p-5">
                <p className="text-xs uppercase text-gray-400 font-semibold">
                  Active Sponsors
                </p>

                <h3 className="text-3xl font-bold text-orange-500 mt-3">186</h3>
              </div>

              <div className="rounded-2xl border border-black/5 bg-[#fafafa] p-5">
                <p className="text-xs uppercase text-gray-400 font-semibold">
                  Team Matching
                </p>

                <h3 className="text-3xl font-bold text-green-600 mt-3">+74</h3>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
