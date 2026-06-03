"use client";

import React from "react";

import {
  ArrowUpRight,
  Award,
  CalendarDays,
  Search,
  Sparkles,
  TrendingUp,
  Trophy,
} from "lucide-react";

import { DashboardSidebar } from "@/components/DashboardSidebar";
import { Button } from "@/components/ui/button";

export default function RankReportPage() {
  const rankData = [
    {
      member: "LA147344",
      reward: "ASSOCIATE",
      remark: "ASSOCIATE ACHIEVED",
      date: "15/05/2026",
      growth: "+12%",
    },

    {
      member: "LA147355",
      reward: "SILVER",
      remark: "SILVER LEVEL UNLOCKED",
      date: "16/05/2026",
      growth: "+24%",
    },

    {
      member: "LA147366",
      reward: "GOLD",
      remark: "GOLD ACHIEVEMENT COMPLETED",
      date: "18/05/2026",
      growth: "+38%",
    },
  ];

  return (
    <div className="flex min-h-screen bg-[#f6f7f9] -ml-70">
      <DashboardSidebar role="client" />

      <main className="flex-1 overflow-auto">
        <div className="max-w-[1600px] mx-auto px-6 lg:px-8 py-8">
          {/* HERO */}
          <div className=" overflow-hidden mb-8">
            <div className="grid grid-cols-1 xl:grid-cols-[1.15fr_0.85fr]">
              {/* LEFT */}
              <div className="p-7 lg:p-10">
                {/* TOP */}
                <div className="flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-orange-500" />

                      <span className="text-[12px] uppercase tracking-[0.2em] font-medium text-orange-500">
                        Rank Analytics
                      </span>
                    </div>

                    <h1 className="text-[54px] md:text-[62px] leading-[0.9] tracking-[-5px] font-[700] text-[#111827] mt-7">
                      Rank Report
                    </h1>
                  </div>

                  {/* FLOAT ICON */}
                  <div className="hidden md:flex w-18 h-18 rounded-[28px] border border-[#eceff3] items-center justify-center">
                    <Award className="w-8 h-8 text-orange-500" />
                  </div>
                </div>

                {/* DESC */}
                <p className="text-[14px] text-gray-500 mt-7 max-w-2xl leading-relaxed">
                  Monitor leadership achievements, rank growth and recognition
                  milestones from your business performance.
                </p>

                {/* FILTER BAR */}
                <div className="mt-12 flex flex-col lg:flex-row gap-4">
                  {/* DATE */}
                  <div className="flex-1">
                    <label className="text-[11px] uppercase tracking-wide text-gray-400 mb-3 block">
                      From Date
                    </label>

                    <div className="relative">
                      <input
                        type="date"
                        className="w-full h-13 rounded-2xl border border-[#dfe3e8] bg-white px-4 pr-11 text-[14px] text-black outline-none focus:border-black transition-all duration-300 appearance-none"
                      />

                      <CalendarDays className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    </div>
                  </div>

                  {/* DATE */}
                  <div className="flex-1">
                    <label className="text-[11px] uppercase tracking-wide text-gray-400 mb-3 block">
                      To Date
                    </label>

                    <div className="relative">
                      <input
                        type="date"
                        className="w-full h-13 rounded-2xl border border-[#dfe3e8] bg-white px-4 pr-11 text-[14px] text-black outline-none focus:border-black transition-all duration-300 appearance-none"
                      />

                      <CalendarDays className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    </div>
                  </div>

                  {/* BUTTON */}
                  <div className="lg:w-[180px] flex items-end">
                    <Button className="group relative overflow-hidden h-13 w-full rounded-2xl border border-black bg-white text-[14px] font-medium text-black hover:text-white transition-all duration-500">
                      {/* FILL */}
                      <span className="absolute inset-0 z-0 overflow-hidden rounded-2xl">
                        <span className="absolute left-[-130%] top-0 h-[260%] w-[220%] rotate-[25deg] bg-orange-500 transition-all duration-700 ease-out group-hover:left-[-20%]" />
                      </span>

                      <span className="relative z-10 flex items-center">
                        <Search className="w-4 h-4 mr-2" />
                        Search Report
                      </span>
                    </Button>
                  </div>
                </div>
              </div>

              {/* RIGHT */}
              <div className="border-t xl:border-t-0 xl:border-l border-[#edf1f5] p-7 lg:p-10 flex flex-col justify-between">
                {/* TOP */}
                <div>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-gray-400">
                    Total Achievements
                  </p>

                  <h2 className="text-[88px] leading-none tracking-[-6px] font-[700] text-[#111827] mt-5">
                    12
                  </h2>

                  {/* PROGRESS */}
                  <div className="mt-10">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-[12px] text-gray-500">
                        Achievement Progress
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

                {/* BOTTOM */}
                <div className="space-y-5 mt-12">
                  {/* CARD */}
                  <div className="rounded-[26px] border border-[#edf1f5] p-5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-11 h-11 rounded-2xl border border-[#eceff3] flex items-center justify-center">
                          <Trophy className="w-5 h-5 text-yellow-600" />
                        </div>

                        <div>
                          <p className="text-[12px] text-gray-500">
                            Highest Rank
                          </p>

                          <h4 className="text-[15px] font-medium text-black mt-1">
                            GOLD LEADER
                          </h4>
                        </div>
                      </div>

                      <span className="text-[20px] font-[700] text-black">
                        #01
                      </span>
                    </div>
                  </div>

                  {/* CARD */}
                  <div className="rounded-[26px] border border-[#edf1f5] p-5">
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
                            Improved Performance
                          </h4>
                        </div>
                      </div>

                      <span className="text-[20px] font-[700] text-orange-500">
                        +32%
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* LIST */}
          {/* LIST */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
            {rankData.map((item, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-[34px] border border-[#e7ebf0] bg-white p-7 hover:border-black transition-all duration-300"
              >
                {/* TOP */}
                <div className="flex items-start justify-between">
                  {/* LEFT */}
                  <div className="flex items-center gap-4">
                    {/* ICON */}
                    <div className="relative">
                      <div className="w-16 h-16 rounded-[24px] border border-[#eceff3] flex items-center justify-center">
                        <Award className="w-7 h-7 text-orange-500" />
                      </div>

                      <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-orange-500 border-[3px] border-white" />
                    </div>

                    {/* TEXT */}
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.2em] text-gray-400">
                        Achievement Rank
                      </p>

                      <h2 className="text-[30px] leading-none font-[700] tracking-[-2px] text-black mt-2">
                        {item.reward}
                      </h2>

                      <div className="flex items-center gap-2 mt-4">
                        <Sparkles className="w-4 h-4 text-orange-500" />

                        <span className="text-[13px] font-medium text-orange-500">
                          Rank Achieved
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* GROWTH */}
                  <div className="text-right">
                    <p className="text-[11px] uppercase tracking-wide text-gray-400">
                      Growth
                    </p>

                    <h3 className="text-[22px] font-[700] text-orange-500 mt-2">
                      {item.growth}
                    </h3>
                  </div>
                </div>

                {/* CENTER */}
                <div className="mt-8 pt-6 border-t border-[#eef1f4]">
                  <div className="grid grid-cols-2 gap-5">
                    {/* MEMBER */}
                    <div>
                      <p className="text-[11px] uppercase tracking-wide text-gray-400">
                        Member ID
                      </p>

                      <h4 className="text-[15px] font-medium text-black mt-2">
                        {item.member}
                      </h4>
                    </div>

                    {/* DATE */}
                    <div>
                      <p className="text-[11px] uppercase tracking-wide text-gray-400">
                        Achievement Date
                      </p>

                      <h4 className="text-[15px] font-medium text-black mt-2">
                        {item.date}
                      </h4>
                    </div>
                  </div>

                  {/* REMARK */}
                  <div className="mt-7">
                    <p className="text-[11px] uppercase tracking-wide text-gray-400">
                      Recognition Remark
                    </p>

                    <h3 className="text-[18px] leading-relaxed font-[600] tracking-[-0.5px] text-[#111827] mt-3">
                      {item.remark}
                    </h3>
                  </div>
                </div>

                {/* FOOTER */}
                <div className="mt-8 pt-5 border-t border-[#eef1f4] flex items-center justify-between">
                  {/* STATUS */}
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-2xl border border-[#eceff3] flex items-center justify-center">
                      <Trophy className="w-4 h-4 text-yellow-600" />
                    </div>

                    <div>
                      <p className="text-[11px] text-gray-500">
                        Achievement Status
                      </p>

                      <h4 className="text-[14px] font-medium text-black mt-1">
                        Successfully Unlocked
                      </h4>
                    </div>
                  </div>

                  {/* BUTTON */}
                  <button className="group flex items-center gap-2 text-[13px] font-medium text-black hover:text-orange-500 transition-all duration-300">
                    View Report
                    <ArrowUpRight className="w-4 h-4 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
