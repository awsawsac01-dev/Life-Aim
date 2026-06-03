"use client";

import React from "react";

import {
  ArrowUpRight,
  CalendarDays,
  CheckCircle2,
  GitBranch,
  IndianRupee,
  Search,
  TrendingUp,
} from "lucide-react";

import { DashboardSidebar } from "@/components/DashboardSidebar";
import { Button } from "@/components/ui/button";

export default function BinaryIncomePage() {
  const data = [
    {
      date: "15 May 2026",
      left: "2500 PV",
      right: "2500 PV",
      matched: "2500 PV",
      income: "₹12,500",
      status: "Paid",
    },

    {
      date: "14 May 2026",
      left: "1800 PV",
      right: "1800 PV",
      matched: "1800 PV",
      income: "₹9,000",
      status: "Pending",
    },

    {
      date: "13 May 2026",
      left: "3000 PV",
      right: "3000 PV",
      matched: "3000 PV",
      income: "₹15,000",
      status: "Paid",
    },
  ];

  return (
    <div className="flex min-h-screen bg-[#f4f6f8] -ml-70">
      <DashboardSidebar role="client" />

      <main className="flex-1 overflow-auto">
        <div className="max-w-[1500px] mx-auto px-6 lg:px-8 py-8">
          {/* TOP */}
          <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-6 mb-10">
            {/* LEFT */}
            <div>
              <p className="text-[13px] font-medium text-orange-500 mb-3">
                Income Overview
              </p>

              <h1 className="text-[42px] md:text-[54px] font-[700] tracking-[-3px] text-[#111827] leading-none">
                Binary Income
              </h1>

              <p className="text-[14px] text-gray-500 mt-5 max-w-2xl leading-relaxed">
                View your binary matching performance and payout activity.
              </p>
            </div>

            {/* FILTER */}
            <div className="flex flex-wrap gap-3">
              {/* DATE */}
              <div className="relative">
                <input
                  type="date"
                  className="w-[190px] h-12 rounded-2xl border border-[#dfe3e8] bg-white px-4 pr-11 text-[14px] text-black outline-none focus:border-black transition-all duration-300 appearance-none"
                />

                <CalendarDays className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              </div>

              {/* DATE */}
              <div className="relative">
                <input
                  type="date"
                  className="w-[190px] h-12 rounded-2xl border border-[#dfe3e8] bg-white px-4 pr-11 text-[14px] text-black outline-none focus:border-black transition-all duration-300 appearance-none"
                />

                <CalendarDays className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              </div>

              {/* BUTTON */}
              <Button className="group relative overflow-hidden h-11 px-5 rounded-xl border border-black bg-white text-[14px] font-medium text-black shadow-none transition-all duration-500 hover:text-white">
                {/* FILL ANIMATION */}
                <span className="absolute inset-0 z-0 overflow-hidden rounded-xl">
                  <span className="absolute left-[-130%] top-0 h-[260%] w-[220%] rotate-[25deg] bg-orange-500 transition-all duration-700 ease-out group-hover:left-[-20%]" />
                </span>

                {/* CONTENT */}
                <span className="relative z-10 flex items-center">
                  <Search className="w-4 h-4 mr-2" />
                  Search
                </span>
              </Button>
            </div>
          </div>

          {/* TOP CARDS */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
            {/* CARD */}
            <div className="rounded-[30px]  border border-[#e7eaee] p-7">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-[13px] text-gray-500">Total Income</p>

                  <h2 className="text-[40px] font-[700] tracking-[-2px] text-[#111827] mt-3">
                    ₹21K
                  </h2>
                </div>

                <div className="w-14 h-14 rounded-2xl bg-[#111827] flex items-center justify-center">
                  <IndianRupee className="w-6 h-6 text-white" />
                </div>
              </div>

              <div className="flex items-center gap-2 mt-7">
                <TrendingUp className="w-4 h-4 text-green-500" />

                <span className="text-[13px] font-medium text-green-600">
                  +18% this month
                </span>
              </div>
            </div>

            {/* CARD */}
            <div className="rounded-[30px]  border border-[#e7eaee] p-7">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-[13px] text-gray-500">Matched PV</p>

                  <h2 className="text-[40px] font-[700] tracking-[-2px] text-[#111827] mt-3">
                    4300
                  </h2>
                </div>

                <div className="w-14 h-14 rounded-2xl bg-orange-50 flex items-center justify-center">
                  <GitBranch className="w-6 h-6 text-orange-500" />
                </div>
              </div>

              <div className="flex items-center gap-2 mt-7">
                <ArrowUpRight className="w-4 h-4 text-orange-500" />

                <span className="text-[13px] font-medium text-orange-500">
                  Matching Active
                </span>
              </div>
            </div>

            {/* CARD */}
            <div className="rounded-[30px] border border-[#e7eaee] p-7">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-[13px] text-gray-500">Pending Income</p>

                  <h2 className="text-[40px] font-[700] tracking-[-2px] text-[#111827] mt-3">
                    ₹9K
                  </h2>
                </div>

                <div className="w-14 h-14 rounded-2xl bg-yellow-50 flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-yellow-600" />
                </div>
              </div>

              <div className="flex items-center gap-2 mt-7">
                <div className="w-2 h-2 rounded-full bg-yellow-500" />

                <span className="text-[13px] font-medium text-yellow-600">
                  Awaiting clearance
                </span>
              </div>
            </div>
          </div>

          {/* TABLE STYLE */}
          <div className="rounded-[34px] bg-white border border-[#e7eaee] overflow-hidden">
            {/* HEADER */}
            <div className="grid grid-cols-[1.1fr_1fr_1fr_1fr_1fr] gap-5 px-8 py-5 border-b border-[#eef1f4] bg-[#fafafa]">
              <p className="text-[12px] font-semibold text-gray-500 uppercase tracking-wide">
                Matching Date
              </p>

              <p className="text-[12px] font-semibold text-gray-500 uppercase tracking-wide">
                Left PV
              </p>

              <p className="text-[12px] font-semibold text-gray-500 uppercase tracking-wide">
                Right PV
              </p>

              <p className="text-[12px] font-semibold text-gray-500 uppercase tracking-wide">
                Matched PV
              </p>

              <p className="text-[12px] font-semibold text-gray-500 uppercase tracking-wide text-right">
                Income
              </p>
            </div>

            {/* ROWS */}
            {data.map((item, index) => (
              <div
                key={index}
                className="grid grid-cols-[1.1fr_1fr_1fr_1fr_1fr] gap-5 px-8 py-7 border-b border-[#eef1f4] last:border-0 hover:bg-[#fafafa] transition-all duration-300"
              >
                {/* DATE */}
                <div className="flex items-center gap-4">
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                      item.status === "Paid" ? "bg-green-50" : "bg-yellow-50"
                    }`}
                  >
                    <CheckCircle2
                      className={`w-5 h-5 ${
                        item.status === "Paid"
                          ? "text-green-600"
                          : "text-yellow-600"
                      }`}
                    />
                  </div>

                  <div>
                    <h3 className="text-[15px] font-[600] text-[#111827]">
                      {item.date}
                    </h3>

                    <p className="text-[12px] text-gray-500 mt-1">
                      {item.status}
                    </p>
                  </div>
                </div>

                {/* LEFT */}
                <div className="flex items-center">
                  <h4 className="text-[15px] font-medium text-black">
                    {item.left}
                  </h4>
                </div>

                {/* RIGHT */}
                <div className="flex items-center">
                  <h4 className="text-[15px] font-medium text-black">
                    {item.right}
                  </h4>
                </div>

                {/* MATCH */}
                <div className="flex items-center">
                  <div className="px-4 py-2 rounded-full bg-[#f4f6f8]">
                    <span className="text-[13px] font-medium text-black">
                      {item.matched}
                    </span>
                  </div>
                </div>

                {/* INCOME */}
                <div className="flex items-center justify-end">
                  <h2 className="text-[28px] font-[700] tracking-[-1px] text-[#111827]">
                    {item.income}
                  </h2>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
