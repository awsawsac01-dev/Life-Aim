"use client";

import React from "react";

import {
  ArrowUpRight,
  Gem,
  IndianRupee,
  Layers3,
  Sparkles,
  TrendingUp,
  Trophy,
} from "lucide-react";

import { DashboardSidebar } from "@/components/DashboardSidebar";

export default function RoyaltyReportPage() {
  const royaltyReports = [
    {
      level: "Silver Royalty",
      month: "May 2026",
      income: "₹12,000",
      status: "Received",
      growth: "+12%",
    },

    {
      level: "Gold Royalty",
      month: "April 2026",
      income: "₹25,000",
      status: "Received",
      growth: "+24%",
    },

    {
      level: "Diamond Royalty",
      month: "March 2026",
      income: "₹40,000",
      status: "Processing",
      growth: "+38%",
    },
  ];

  return (
    <div className="flex min-h-screen bg-[#f7f8fa] -ml-70">
      <DashboardSidebar role="client" />

      <main className="flex-1 overflow-auto">
        <div className="max-w-[1650px] mx-auto px-6 lg:px-8 py-8">
          {/* TOP SECTION */}
          <div className="grid grid-cols-1 xl:grid-cols-[1.2fr_0.8fr] gap-6 mb-8">
            {/* LEFT */}
            <div className="p-7 lg:p-10">
              {/* LABEL */}
              <div className="inline-flex items-center gap-2 rounded-full border border-[#eceff3] px-4 py-2">
                <Layers3 className="w-4 h-4 text-orange-500" />

                <span className="text-[12px] uppercase tracking-[0.2em] font-medium text-orange-500">
                  Royalty Dashboard
                </span>
              </div>

              {/* TITLE */}
              <div className="mt-8">
                <h1 className="text-[58px] md:text-[58px] leading-[0.88] font-[700] text-[#111827]">
                  Reward Analytics
                </h1>

                <p className="text-[14px] text-gray-500 leading-relaxed mt-6 max-w-2xl">
                  View royalty earnings, leadership bonuses and business reward
                  activities in one clean dashboard.
                </p>
              </div>

              {/* BOTTOM STATS */}
              <div className="flex flex-wrap gap-10 mt-14">
                {/* ITEM */}
                <div>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-gray-400">
                    Active Rewards
                  </p>

                  <h3 className="text-[40px] font-[700] tracking-[-2px] text-black mt-2">
                    03
                  </h3>
                </div>

                {/* ITEM */}
                <div>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-gray-400">
                    Total Income
                  </p>

                  <h3 className="text-[40px] font-[700] tracking-[-2px] text-black mt-2">
                    ₹77K
                  </h3>
                </div>

                {/* ITEM */}
                <div>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-gray-400">
                    Growth Rate
                  </p>

                  <h3 className="text-[40px] font-[700] tracking-[-2px] text-orange-500 mt-2">
                    +32%
                  </h3>
                </div>
              </div>
            </div>

            {/* RIGHT */}
            <div className="rounded-[38px] border border-[#e8edf2] bg-white p-7 lg:p-8 flex flex-col justify-between">
              {/* TOP */}
              <div>
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-gray-400">
                      Current Reward
                    </p>

                    <h2 className="text-[82px] leading-none tracking-[-6px] font-[700] text-[#111827] mt-5">
                      ₹40K
                    </h2>
                  </div>

                  <div className="w-16 h-16 rounded-[26px] border border-[#eceff3] flex items-center justify-center">
                    <Gem className="w-7 h-7 text-orange-500" />
                  </div>
                </div>

                {/* LINE */}
                <div className="mt-10">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[12px] text-gray-500">
                      Royalty Progress
                    </span>

                    <span className="text-[12px] font-medium text-orange-500">
                      92%
                    </span>
                  </div>

                  <div className="w-full h-[6px] rounded-full bg-[#edf1f5] overflow-hidden">
                    <div className="w-[92%] h-full rounded-full bg-orange-500" />
                  </div>
                </div>
              </div>

              {/* INFO */}
              <div className="space-y-5 mt-12">
                {/* ITEM */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-11 h-11 rounded-2xl border border-[#eceff3] flex items-center justify-center">
                      <Trophy className="w-5 h-5 text-yellow-600" />
                    </div>

                    <div>
                      <p className="text-[12px] text-gray-500">
                        Highest Reward
                      </p>

                      <h4 className="text-[15px] font-medium text-black mt-1">
                        Diamond Royalty
                      </h4>
                    </div>
                  </div>

                  <span className="text-[18px] font-[700] text-black">#01</span>
                </div>

                {/* ITEM */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-11 h-11 rounded-2xl border border-[#eceff3] flex items-center justify-center">
                      <TrendingUp className="w-5 h-5 text-green-600" />
                    </div>

                    <div>
                      <p className="text-[12px] text-gray-500">
                        Monthly Growth
                      </p>

                      <h4 className="text-[15px] font-medium text-black mt-1">
                        Increased Performance
                      </h4>
                    </div>
                  </div>

                  <span className="text-[18px] font-[700] text-orange-500">
                    +32%
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* UNIQUE REPORT UI */}
          <div className="space-y-5">
            {royaltyReports.map((item, index) => (
              <div
                key={index}
                className="group rounded-[34px] border border-[#e8edf2] bg-white overflow-hidden hover:border-black transition-all duration-300"
              >
                <div className="grid grid-cols-1 xl:grid-cols-[220px_1fr_260px]">
                  {/* LEFT STRIP */}
                  <div className="border-b xl:border-b-0 xl:border-r border-[#eef2f6] p-7 flex xl:flex-col items-center xl:items-start justify-between gap-6">
                    {/* ICON */}
                    <div className="w-16 h-16 rounded-[26px] border border-[#eceff3] flex items-center justify-center">
                      <Gem className="w-7 h-7 text-orange-500" />
                    </div>

                    {/* STATUS */}
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.18em] text-gray-400">
                        Status
                      </p>

                      <h4
                        className={`text-[15px] font-medium mt-2 ${
                          item.status === "Received"
                            ? "text-green-600"
                            : "text-yellow-600"
                        }`}
                      >
                        {item.status}
                      </h4>
                    </div>
                  </div>

                  {/* CENTER */}
                  <div className="p-7 lg:p-8">
                    {/* TOP */}
                    <div className="flex flex-wrap items-center gap-3">
                      <h2 className="text-[36px] leading-none tracking-[-2px] font-[700] text-black">
                        {item.level}
                      </h2>

                      <div className="flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-orange-500" />

                        <span className="text-[12px] font-medium text-orange-500">
                          Leadership Reward
                        </span>
                      </div>
                    </div>

                    {/* DESC */}
                    <p className="text-[14px] text-gray-500 leading-relaxed mt-5 max-w-2xl">
                      Royalty reward generated from monthly business
                      performance, leadership activity and network growth.
                    </p>

                    {/* META */}
                    <div className="flex flex-wrap gap-10 mt-8">
                      {/* ITEM */}
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.18em] text-gray-400">
                          Reward Month
                        </p>

                        <h4 className="text-[15px] font-medium text-black mt-2">
                          {item.month}
                        </h4>
                      </div>

                      {/* ITEM */}
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.18em] text-gray-400">
                          Growth
                        </p>

                        <h4 className="text-[15px] font-medium text-orange-500 mt-2">
                          {item.growth}
                        </h4>
                      </div>
                    </div>
                  </div>

                  {/* RIGHT */}
                  <div className="border-t xl:border-t-0 xl:border-l border-[#eef2f6] p-7 flex flex-col justify-between">
                    {/* AMOUNT */}
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.18em] text-gray-400">
                        Royalty Income
                      </p>

                      <div className="flex items-center gap-2 mt-5">
                        <IndianRupee className="w-7 h-7 text-black" />

                        <h3 className="text-[54px] leading-none tracking-[-3px] font-[700] text-[#111827]">
                          {item.income.replace("₹", "")}
                        </h3>
                      </div>
                    </div>

                    {/* BUTTON */}
                    <button className="group flex items-center gap-2 text-[14px] font-medium text-black hover:text-orange-500 transition-all duration-300 mt-10">
                      View Full Report
                      <ArrowUpRight className="w-4 h-4 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
