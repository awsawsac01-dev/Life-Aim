"use client";

import React from "react";

import {
  ArrowUpRight,
  Crown,
  IndianRupee,
  Medal,
  Sparkles,
  TrendingUp,
} from "lucide-react";

import { DashboardSidebar } from "@/components/DashboardSidebar";

export default function RoyaltyIncomePage() {
  const royaltyData = [
    {
      level: "Silver Royalty",
      amount: "₹12,000",
      month: "May 2026",
      status: "Received",
      growth: "+12%",
    },

    {
      level: "Gold Royalty",
      amount: "₹25,000",
      month: "April 2026",
      status: "Received",
      growth: "+24%",
    },

    {
      level: "Diamond Royalty",
      amount: "₹40,000",
      month: "March 2026",
      status: "Processing",
      growth: "+38%",
    },
  ];

  return (
    <div className="flex min-h-screen bg-[#f6f7f9] -ml-70">
      <DashboardSidebar role="client" />

      <main className="flex-1 overflow-auto">
        <div className="max-w-[1600px] mx-auto px-6 lg:px-8 py-8">
          {/* HERO */}
          <div className="  overflow-hidden mb-8">
            <div className="grid grid-cols-1 xl:grid-cols-[1.1fr_0.9fr]">
              {/* LEFT */}
              <div className="p-7 lg:p-10">
                {/* LABEL */}
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-orange-500" />

                  <span className="text-[12px] uppercase tracking-[0.18em] font-medium text-orange-500">
                    Royalty Analytics
                  </span>
                </div>

                {/* TITLE */}
                <div className="mt-7">
                  <h1 className="text-[52px] md:text-[60px] leading-[0.9] tracking-[-5px] font-[700] text-[#111827]">
                    Royalty Income
                  </h1>

                  <p className="text-[14px] text-gray-500 mt-6 leading-relaxed max-w-2xl">
                    Track monthly leadership rewards, royalty achievements and
                    performance bonuses earned through your network growth.
                  </p>
                </div>

                {/* STATS */}
                <div className="flex flex-wrap gap-10 mt-12">
                  {/* ITEM */}
                  <div>
                    <p className="text-[12px] uppercase tracking-wide text-gray-500">
                      Active Rewards
                    </p>

                    <h3 className="text-[38px] font-[700] tracking-[-2px] text-black mt-2">
                      03
                    </h3>
                  </div>

                  {/* ITEM */}
                  <div>
                    <p className="text-[12px] uppercase tracking-wide text-gray-500">
                      Total Earnings
                    </p>

                    <h3 className="text-[38px] font-[700] tracking-[-2px] text-black mt-2">
                      ₹77K
                    </h3>
                  </div>

                  {/* ITEM */}
                  <div>
                    <p className="text-[12px] uppercase tracking-wide text-gray-500">
                      Growth Rate
                    </p>

                    <h3 className="text-[38px] font-[700] tracking-[-2px] text-orange-500 mt-2">
                      +32%
                    </h3>
                  </div>
                </div>
              </div>

              {/* RIGHT */}
              <div className="border-t xl:border-t-0 xl:border-l border-[#edf1f5] p-7 lg:p-10 flex flex-col justify-between">
                {/* TOP */}
                <div>
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-[12px] uppercase tracking-wide text-gray-500">
                        Current Royalty
                      </p>

                      <h2 className="text-[72px] leading-none tracking-[-5px] font-[700] text-[#111827] mt-5">
                        ₹40K
                      </h2>
                    </div>

                    <div className="w-15 h-15 rounded-[24px] border border-[#eceff3] flex items-center justify-center">
                      <Crown className="w-7 h-7 text-orange-500" />
                    </div>
                  </div>

                  {/* PROGRESS */}
                  <div className="mt-12">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-[12px] text-gray-500">
                        Leadership Performance
                      </span>

                      <span className="text-[12px] font-medium text-orange-500">
                        84%
                      </span>
                    </div>

                    <div className="w-full h-[6px] rounded-full bg-[#edf1f5] overflow-hidden">
                      <div className="w-[84%] h-full rounded-full bg-orange-500" />
                    </div>
                  </div>
                </div>

                {/* INFO */}
                <div className="space-y-5 mt-12">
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

                  {/* ITEM */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-11 h-11 rounded-2xl border border-[#eceff3] flex items-center justify-center">
                        <Medal className="w-5 h-5 text-yellow-600" />
                      </div>

                      <div>
                        <p className="text-[12px] text-gray-500">
                          Leadership Rank
                        </p>

                        <h4 className="text-[15px] font-medium text-black mt-1">
                          Gold Leadership
                        </h4>
                      </div>
                    </div>

                    <span className="text-[18px] font-[700] text-black">
                      #02
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* LIST */}
          <div className="space-y-4">
            {royaltyData.map((item, index) => (
              <div
                key={index}
                className="rounded-[26px] border border-[#e7ebf0] px-6 py-5 hover:border-black transition-all duration-300"
              >
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                  {/* LEFT */}
                  <div className="flex items-center gap-4">
                    {/* ICON */}
                    <div className="w-14 h-14 rounded-2xl border border-[#eceff3] flex items-center justify-center shrink-0">
                      <Crown className="w-6 h-6 text-orange-500" />
                    </div>

                    {/* DETAILS */}
                    <div>
                      <div className="flex flex-wrap items-center gap-3">
                        <h2 className="text-[22px] font-[600] tracking-[-1px] text-black">
                          {item.level}
                        </h2>

                        <span
                          className={`text-[12px] font-medium ${
                            item.status === "Received"
                              ? "text-green-600"
                              : "text-yellow-600"
                          }`}
                        >
                          {item.status}
                        </span>
                      </div>

                      {/* META */}
                      <div className="flex flex-wrap items-center gap-6 mt-3">
                        <div>
                          <p className="text-[11px] uppercase tracking-wide text-gray-400">
                            Month
                          </p>

                          <h4 className="text-[13px] font-medium text-black mt-1">
                            {item.month}
                          </h4>
                        </div>

                        <div>
                          <p className="text-[11px] uppercase tracking-wide text-gray-400">
                            Growth
                          </p>

                          <h4 className="text-[13px] font-medium text-orange-500 mt-1">
                            {item.growth}
                          </h4>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* RIGHT */}
                  <div className="lg:text-right">
                    <p className="text-[11px] uppercase tracking-wide text-gray-400">
                      Amount
                    </p>

                    <h3 className="text-[38px] leading-none font-[700] tracking-[-2px] text-[#111827] mt-2">
                      {item.amount}
                    </h3>

                    <button className="group flex items-center gap-2 lg:ml-auto mt-4 text-[13px] font-medium text-black hover:text-orange-500 transition-all duration-300">
                      View Details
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
