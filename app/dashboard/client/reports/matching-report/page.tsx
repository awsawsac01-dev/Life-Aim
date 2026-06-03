"use client";

import React from "react";

import {
  ArrowUpRight,
  BarChart3,
  CalendarDays,
  CheckCircle2,
  IndianRupee,
  Search,
  TrendingUp,
} from "lucide-react";

import { DashboardSidebar } from "@/components/DashboardSidebar";
import { Button } from "@/components/ui/button";

export default function MatchingReportPage() {
  const matchingData = [
    {
      date: "15/05/2026",
      left: "2500",
      right: "2500",
      matched: "2500",
      amount: "₹12,500",
      status: "Paid",
      growth: "+12%",
    },

    {
      date: "14/05/2026",
      left: "1800",
      right: "1800",
      matched: "1800",
      amount: "₹9,000",
      status: "Pending",
      growth: "+8%",
    },

    {
      date: "13/05/2026",
      left: "3200",
      right: "3200",
      matched: "3200",
      amount: "₹16,000",
      status: "Paid",
      growth: "+18%",
    },
  ];

  return (
    <div className="flex min-h-screen bg-[#f7f8fa] -ml-70">
      <DashboardSidebar role="client" />

      <main className="flex-1 overflow-auto">
        <div className="max-w-[1650px] mx-auto px-6 lg:px-8 py-8">
          {/* HERO */}
          <div className="grid grid-cols-1 xl:grid-cols-[1.05fr_0.95fr] gap-6 mb-8">
            {/* LEFT PANEL */}
            <div className="relative overflow-hidden ">
              {/* TOP BAR */}
              <div className="flex items-center justify-between px-7 lg:px-9 py-6 border-b border-[#eef2f6]">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.22em] text-gray-400">
                    Binary Analytics
                  </p>

                  <h2 className="text-[20px] font-[700] tracking-[-1px] text-black mt-2">
                    Matching Intelligence
                  </h2>
                </div>

                <div className="w-14 h-14 rounded-[20px] border border-[#eceff3] flex items-center justify-center">
                  <BarChart3 className="w-6 h-6 text-orange-500" />
                </div>
              </div>

              {/* CENTER */}
              <div className="p-7 lg:p-9">
                {/* BIG VALUE */}
                <div className="flex flex-wrap items-end gap-5">
                  <div>
                    <p className="text-[12px] uppercase tracking-[0.2em] text-gray-400">
                      Total Income
                    </p>

                    <h1 className="text-[90px] md:text-[70px] leading-[0.9] tracking-[-8px] font-[700] text-[#111827] mt-3">
                      ₹37K
                    </h1>
                  </div>

                  {/* MINI CARD */}
                  <div className="mb-3 rounded-[26px] border border-[#edf1f5] px-5 py-4">
                    <p className="text-[11px] uppercase tracking-[0.16em] text-gray-400">
                      Accuracy
                    </p>

                    <h4 className="text-[28px] font-[700] tracking-[-1px] text-orange-500 mt-2">
                      94%
                    </h4>
                  </div>
                </div>

                {/* INFO STRIP */}
                <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* CARD */}
                  <div className="rounded-[26px] border border-[#edf1f5] p-5">
                    <p className="text-[11px] uppercase tracking-[0.18em] text-gray-400">
                      Today Match
                    </p>

                    <h3 className="text-[34px] font-[700] tracking-[-2px] text-black mt-3">
                      2500
                    </h3>
                  </div>

                  {/* CARD */}
                  <div className="rounded-[26px] border border-[#edf1f5] p-5">
                    <p className="text-[11px] uppercase tracking-[0.18em] text-gray-400">
                      Growth
                    </p>

                    <h3 className="text-[34px] font-[700] tracking-[-2px] text-orange-500 mt-3">
                      +24%
                    </h3>
                  </div>

                  {/* CARD */}
                  <div className="rounded-[26px] border border-[#edf1f5] p-5">
                    <p className="text-[11px] uppercase tracking-[0.18em] text-gray-400">
                      Active PV
                    </p>

                    <h3 className="text-[34px] font-[700] tracking-[-2px] text-black mt-3">
                      7.5K
                    </h3>
                  </div>
                </div>
              </div>

              {/* FLOAT LINE */}
              <div className="absolute left-0 bottom-0 w-full h-[5px] bg-[#f3f4f6] overflow-hidden">
                <div className="w-[70%] h-full bg-orange-500" />
              </div>
            </div>

            {/* RIGHT PANEL */}
            <div className="rounded-[42px] border border-[#e8edf2]  overflow-hidden">
              {/* HEADER */}
              <div className="px-7 lg:px-9 py-6 border-b border-[#eef2f6]">
                <p className="text-[11px] uppercase tracking-[0.22em] text-gray-400">
                  Search Reports
                </p>

                <h2 className="text-[22px] font-[700] tracking-[-1px] text-black mt-2">
                  Filter Matching Data
                </h2>
              </div>

              {/* BODY */}
              <div className="p-7 lg:p-9 space-y-7">
                {/* DATE */}
                <div>
                  <label className="text-[11px] uppercase tracking-[0.18em] text-gray-400 mb-3 block">
                    From Date
                  </label>

                  <div className="relative">
                    <input
                      type="date"
                      className="w-full h-14 rounded-[22px] border border-[#dfe3e8] bg-white px-5 pr-12 text-[14px] text-black outline-none focus:border-black transition-all duration-300 appearance-none"
                    />

                    <CalendarDays className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  </div>
                </div>

                {/* DATE */}
                <div>
                  <label className="text-[11px] uppercase tracking-[0.18em] text-gray-400 mb-3 block">
                    To Date
                  </label>

                  <div className="relative">
                    <input
                      type="date"
                      className="w-full h-14 rounded-[22px] border border-[#dfe3e8] bg-white px-5 pr-12 text-[14px] text-black outline-none focus:border-black transition-all duration-300 appearance-none"
                    />

                    <CalendarDays className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  </div>
                </div>

                {/* BUTTON */}
                <Button className="group relative overflow-hidden h-14 w-full rounded-[22px] border border-black bg-white text-[14px] font-medium text-black hover:text-white transition-all duration-500">
                  {/* FILL */}
                  <span className="absolute inset-0 z-0 overflow-hidden rounded-[22px]">
                    <span className="absolute left-[-140%] top-0 h-[260%] w-[220%] rotate-[18deg] bg-orange-500 transition-all duration-700 ease-out group-hover:left-[-20%]" />
                  </span>

                  <span className="relative z-10 flex items-center justify-center">
                    <Search className="w-4 h-4 mr-2" />
                    Generate Report
                  </span>
                </Button>

                {/* BOTTOM INFO */}
                <div className="pt-6 border-t border-[#eef2f6] flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-11 h-11 rounded-2xl border border-[#eceff3] flex items-center justify-center">
                      <TrendingUp className="w-5 h-5 text-green-600" />
                    </div>

                    <div>
                      <p className="text-[12px] text-gray-500">
                        Match Efficiency
                      </p>

                      <h4 className="text-[15px] font-medium text-black mt-1">
                        Stable Performance
                      </h4>
                    </div>
                  </div>

                  <span className="text-[20px] font-[700] text-orange-500">
                    +18%
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* NEW UNIQUE LIST DESIGN */}
          <div className="space-y-5">
            {matchingData.map((item, index) => (
              <div
                key={index}
                className="rounded-[36px] border border-[#e8edf2] bg-white overflow-hidden hover:border-black transition-all duration-300"
              >
                <div className="grid grid-cols-1 xl:grid-cols-[180px_1fr_280px]">
                  {/* LEFT SIDE */}
                  <div className="border-b xl:border-b-0 xl:border-r border-[#eef2f6] p-7 flex xl:flex-col items-center xl:items-start justify-between gap-5">
                    {/* NUMBER */}
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.18em] text-gray-400">
                        Entry
                      </p>

                      <h3 className="text-[54px] leading-none tracking-[-3px] font-[700] text-[#111827] mt-3">
                        0{index + 1}
                      </h3>
                    </div>

                    {/* STATUS */}
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.18em] text-gray-400">
                        Status
                      </p>

                      <h4
                        className={`text-[15px] font-medium mt-3 ${
                          item.status === "Paid"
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
                    {/* DATE */}
                    <div className="flex items-center gap-3">
                      <CalendarDays className="w-4 h-4 text-orange-500" />

                      <span className="text-[13px] font-medium text-black">
                        {item.date}
                      </span>
                    </div>

                    {/* PV GRID */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-8">
                      {/* CARD */}
                      <div className="rounded-[24px] border border-[#edf1f5] p-5">
                        <p className="text-[11px] uppercase tracking-[0.18em] text-gray-400">
                          Left PV
                        </p>

                        <h3 className="text-[34px] leading-none tracking-[-2px] font-[700] text-black mt-4">
                          {item.left}
                        </h3>
                      </div>

                      {/* CARD */}
                      <div className="rounded-[24px] border border-[#edf1f5] p-5">
                        <p className="text-[11px] uppercase tracking-[0.18em] text-gray-400">
                          Right PV
                        </p>

                        <h3 className="text-[34px] leading-none tracking-[-2px] font-[700] text-black mt-4">
                          {item.right}
                        </h3>
                      </div>

                      {/* CARD */}
                      <div className="rounded-[24px] border border-[#edf1f5] p-5">
                        <p className="text-[11px] uppercase tracking-[0.18em] text-gray-400">
                          Matched PV
                        </p>

                        <h3 className="text-[34px] leading-none tracking-[-2px] font-[700] text-orange-500 mt-4">
                          {item.matched}
                        </h3>
                      </div>
                    </div>
                  </div>

                  {/* RIGHT */}
                  <div className="border-t xl:border-t-0 xl:border-l border-[#eef2f6] p-7 flex flex-col justify-between">
                    {/* AMOUNT */}
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.18em] text-gray-400">
                        Matching Income
                      </p>

                      <div className="flex items-center gap-2 mt-5">
                        <IndianRupee className="w-7 h-7 text-black" />

                        <h2 className="text-[56px] leading-none tracking-[-3px] font-[700] text-[#111827]">
                          {item.amount.replace("₹", "")}
                        </h2>
                      </div>

                      {/* GROWTH */}
                      <div className="mt-8">
                        <p className="text-[11px] uppercase tracking-[0.18em] text-gray-400">
                          Growth
                        </p>

                        <h4 className="text-[18px] font-[700] text-orange-500 mt-3">
                          {item.growth}
                        </h4>
                      </div>
                    </div>

                    {/* BUTTON */}
                    <button className="group flex items-center gap-2 text-[14px] font-medium text-black hover:text-orange-500 transition-all duration-300 mt-10">
                      View Matching Details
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
