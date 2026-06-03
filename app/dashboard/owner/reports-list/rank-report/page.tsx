"use client";

import { DashboardSidebar } from "@/components/DashboardSidebar";

export default function Page() {
  const rankReports = [
    {
      member: "LA588550",
      reward: "ASSOCIATE",
      remark: "ASSOCIATE ACHIEVED",
      date: "16/05/2026",
      status: "Pending",
    },
    {
      member: "LA100001",
      reward: "DISTRIBUTOR",
      remark: "DISTRIBUTOR ACHIEVED",
      date: "16/05/2026",
      status: "Pending",
    },
    {
      member: "LA005526",
      reward: "ASSOCIATE",
      remark: "ASSOCIATE ACHIEVED",
      date: "16/05/2026",
      status: "Pending",
    },
    {
      member: "LA100001",
      reward: "DIRECTOR",
      remark: "DIRECTOR ACHIEVED",
      date: "16/05/2026",
      status: "Pending",
    },
    {
      member: "LA100001",
      reward: "EXECUTIVE",
      remark: "EXECUTIVE DIRECTOR ACHIEVED",
      date: "16/05/2026",
      status: "Pending",
    },
    {
      member: "LA183474",
      reward: "ASSOCIATE",
      remark: "ASSOCIATE ACHIEVED",
      date: "15/05/2026",
      status: "Pending",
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
                ● Rank Achievement Analytics
              </div>

              <h1 className="text-3xl md:text-4xl font-bold text-[#111827]">
                Rank Report
              </h1>

              <p className="text-sm text-gray-500 mt-2">
                Monitor MLM rank achievements and distributor rewards
              </p>
            </div>

            <button className="h-11 px-5 rounded-xl bg-black text-white text-sm font-medium hover:opacity-90 transition-all w-fit">
              Export Report
            </button>
          </div>

          {/* SEARCH */}
          <div className="bg-white border border-black/5 rounded-2xl p-5 mb-6">
            <div className="flex flex-col md:flex-row gap-4">
              <input
                placeholder="Search username..."
                className="flex-1 h-11 rounded-xl border   border-black text-black   bg-white px-4 text-sm outline-none focus:border-black"
              />

              <button className="h-11 px-8 rounded-xl bg-black text-white text-sm font-medium hover:opacity-90 transition-all">
                Search
              </button>
            </div>
          </div>

          {/* STATS */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 mb-6">
            {[
              {
                title: "Total Rewards",
                value: "12",
                icon: "🏆",
                label: "Rank Achieved",
              },
              {
                title: "Active Members",
                value: "6",
                icon: "👥",
                label: "Growth Network",
              },
              {
                title: "Pending Rewards",
                value: "6",
                icon: "⚡",
                label: "Waiting Approval",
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
                  Rank Overview
                </h2>
              </div>

              <button className="mt-6 h-10 px-5 rounded-xl bg-black text-white text-sm font-medium w-fit">
                Open
              </button>
            </div>
          </div>

          {/* REPORT CARDS */}
          <div className="space-y-5">
            {rankReports.map((item, index) => (
              <div
                key={index}
                className="bg-white border border-black/5 rounded-3xl p-5"
              >
                <div className="flex flex-col xl:flex-row gap-6">
                  {/* LEFT */}
                  <div className="xl:w-[250px]">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-xl border-2  text-black   border-dashed border-black flex items-center justify-center font-semibold">
                        {index + 1}
                      </div>

                      <div className="px-4 h-10 rounded-xl bg-black text-white text-sm font-medium flex items-center">
                        {item.reward}
                      </div>
                    </div>

                    <h2 className="text-2xl font-bold text-[#111827] mt-5">
                      {item.member}
                    </h2>

                    <p className="text-sm text-gray-500 mt-2">
                      Rank Achievement Status
                    </p>

                    <div className="mt-6">
                      <p className="text-xs uppercase text-gray-400 font-semibold">
                        Current Status
                      </p>

                      <h3 className="text-3xl font-bold text-orange-500 mt-2">
                        {item.status}
                      </h3>
                    </div>
                  </div>

                  {/* DETAILS */}
                  <div className="flex-1">
                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                      {[
                        {
                          label: "Member ID",
                          value: item.member,
                        },
                        {
                          label: "Reward",
                          value: item.reward,
                        },
                        {
                          label: "Achievement Date",
                          value: item.date,
                        },
                        {
                          label: "Approval Status",
                          value: item.status,
                        },
                        {
                          label: "Achievement Remark",
                          value: item.remark,
                        },
                        {
                          label: "Report Type",
                          value: "Rank Achievement",
                        },
                      ].map((card, idx) => (
                        <div
                          key={idx}
                          className="rounded-2xl border border-black/5 bg-[#fafafa] p-4"
                        >
                          <p className="text-xs uppercase text-gray-400 font-semibold">
                            {card.label}
                          </p>

                          <h3 className="text-sm font-semibold text-[#111827] mt-3 break-words">
                            {card.value}
                          </h3>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* ACTIONS */}
                  <div className="xl:w-[220px] flex xl:flex-col gap-3">
                    <button className="flex-1 xl:flex-none h-11 px-5 rounded-xl bg-black text-white text-sm font-medium hover:opacity-90 transition-all">
                      View Report
                    </button>

                    <button className="flex-1 xl:flex-none h-11 px-5 rounded-xl border border-black/10 bg-white text-black text-sm font-medium hover:bg-black hover:text-white transition-all">
                      Approve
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
                  Total Rewards
                </p>

                <h3 className="text-3xl font-bold text-[#111827] mt-3">12</h3>
              </div>

              <div className="rounded-2xl border border-black/5 bg-[#fafafa] p-5">
                <p className="text-xs uppercase text-gray-400 font-semibold">
                  Active Members
                </p>

                <h3 className="text-3xl font-bold text-green-600 mt-3">6</h3>
              </div>

              <div className="rounded-2xl border border-black/5 bg-[#fafafa] p-5">
                <p className="text-xs uppercase text-gray-400 font-semibold">
                  Pending Rewards
                </p>

                <h3 className="text-3xl font-bold text-orange-500 mt-3">6</h3>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
