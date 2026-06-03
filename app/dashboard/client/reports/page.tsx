"use client";

import React from "react";
import { DashboardSidebar } from "@/components/DashboardSidebar";
import {
  FileText,
  Download,
  Calendar,
  BarChart3,
  TrendingUp,
  Eye,
  ArrowUpRight,
  PieChart,
  Sparkles,
} from "lucide-react";

export default function ReportsPage() {
  const reports = [
    {
      title: "Monthly Earnings Report",
      category: "Finance",
      date: "March 2026",
      size: "2.4 MB",
      growth: "+18%",
    },

    {
      title: "Network Performance",
      category: "Analytics",
      date: "March 2026",
      size: "1.2 MB",
      growth: "+12%",
    },

    {
      title: "Referral Conversion Report",
      category: "Marketing",
      date: "February 2026",
      size: "3.1 MB",
      growth: "+21%",
    },

    {
      title: "Leadership Bonus Summary",
      category: "Income",
      date: "February 2026",
      size: "1.8 MB",
      growth: "+9%",
    },
  ];

  return (
    <div className="flex min-h-screen bg-[#f6f7fb] -ml-70">
      <DashboardSidebar role="client" />

      <main className="flex-1 overflow-auto">
        <div className="max-w-[1550px] mx-auto px-7 py-7">
          {/* HERO */}
          <div className="relative overflow-hidden rounded-[44px] border border-[#e8e8ea] bg-[#fcfcfd] mb-7">
            {/* Background Layers */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,115,0,0.10),transparent_26%)]" />

            <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(0,0,0,0.03),transparent_30%)]" />

            {/* Noise */}
            <div className="absolute inset-0 opacity-[0.025] bg-[linear-gradient(to_right,#111_1px,transparent_1px),linear-gradient(to_bottom,#111_1px,transparent_1px)] bg-[size:44px_44px]" />

            {/* Orange Line */}
            <div className="absolute left-0 top-0 bottom-0 w-[5px] bg-orange-500" />

            <div className="relative p-10">
              <div className="grid grid-cols-1 2xl:grid-cols-[1.2fr_0.8fr] gap-8 items-center">
                {/* LEFT */}
                <div>
                  {/* Top */}
                  <div className="flex flex-wrap items-center gap-3">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-gray-200 text-orange-500 text-[12px] font-semibold shadow-sm">
                      <Sparkles className="w-4 h-4" />
                      Smart Reports
                    </div>

                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-gray-200 text-green-600 text-[12px] font-semibold shadow-sm">
                      <TrendingUp className="w-4 h-4" />
                      +18% Growth
                    </div>
                  </div>

                  {/* Heading */}
                  <div className="mt-9">
                    <h1 className="text-[88px] leading-[0.84] font-semibold tracking-[-6px] text-[#111111]">
                      Business
                      <br />
                      Reports
                    </h1>

                    <div className="flex items-center gap-3 mt-6">
                      <div className="w-20 h-[4px] rounded-full bg-orange-500" />

                      <p className="text-[15px] text-gray-500 font-medium">
                        Advanced analytics & financial overview
                      </p>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-[17px] leading-relaxed text-gray-600 mt-9 max-w-2xl">
                    Access detailed business reports, earnings analytics,
                    referral performance and intelligent financial insights from
                    one modern reporting dashboard.
                  </p>

                  {/* Bottom Actions */}
                  <div className="flex flex-wrap items-center gap-4 mt-11">
                    {/* Primary */}
                    <button className="group h-[56px] px-8 rounded-2xl bg-[#111111] hover:bg-orange-500 text-white text-[14px] font-medium transition-all duration-300 cursor-pointer flex items-center gap-3 shadow-[0_10px_30px_rgba(0,0,0,0.06)]">
                      Export Reports
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </button>

                    {/* Secondary */}
                    <button className="h-[56px] px-8 rounded-2xl bg-white border border-gray-200 hover:border-orange-300 hover:text-orange-500 text-[#111111] text-[14px] font-medium transition-all duration-300 cursor-pointer">
                      Open Analytics
                    </button>
                  </div>
                </div>

                {/* RIGHT */}
                <div className="space-y-5">
                  {/* Main Card */}
                  <div className="relative overflow-hidden rounded-[36px] border border-black bg-white p-8">
                    {/* Soft Glow */}
                    <div className="absolute top-0 right-0 w-[180px] h-[180px] bg-orange-100 blur-3xl opacity-70 rounded-full" />

                    {/* Background Pattern */}
                    <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#111_1px,transparent_1px),linear-gradient(to_bottom,#111_1px,transparent_1px)] bg-[size:36px_36px]" />

                    <div className="relative">
                      <div className="flex items-start justify-between">
                        <div>
                          {/* Icon */}
                          <div className="w-14 h-14 rounded-2xl bg-[#fff4ec] flex items-center justify-center">
                            <FileText className="w-7 h-7 text-orange-500" />
                          </div>

                          {/* Label */}
                          <p className="text-[14px] text-gray-500 mt-7">
                            Reports Generated
                          </p>

                          {/* Value */}
                          <h2 className="text-[60px] leading-none font-semibold tracking-[-3px] text-[#111111] mt-3">
                            128
                          </h2>
                        </div>

                        {/* Badge */}
                        <div className="px-4 py-2 rounded-full bg-[#eefbf3] text-green-600 text-[12px] font-semibold border border-green-100">
                          Active
                        </div>
                      </div>

                      {/* Progress */}
                      <div className="mt-9">
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-[12px] text-gray-500">
                            System Performance
                          </span>

                          <span className="text-[12px] text-[#111111] font-semibold">
                            84%
                          </span>
                        </div>

                        <div className="w-full h-[7px] rounded-full bg-gray-100 overflow-hidden">
                          <div className="w-[84%] h-full rounded-full bg-orange-500" />
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* Bottom Grid */}
                  <div className="grid grid-cols-2 gap-5">
                    {/* Analytics */}
                    <div className="rounded-[32px] bg-white border border-gray-200 p-6">
                      <div className="w-14 h-14 rounded-2xl bg-[#eef4ff] flex items-center justify-center">
                        <BarChart3 className="w-7 h-7 text-blue-500" />
                      </div>

                      <h3 className="text-[44px] font-semibold tracking-[-2px] text-[#111111] mt-8">
                        84
                      </h3>

                      <p className="text-[14px] text-gray-500 mt-2">Insights</p>
                    </div>

                    {/* Performance */}
                    <div className="rounded-[32px] bg-gradient-to-br from-[#fff7f0] to-[#fffdf9] border border-orange-100 p-6">
                      <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center border border-orange-100">
                        <TrendingUp className="w-7 h-7 text-orange-500" />
                      </div>

                      <h3 className="text-[44px] font-semibold tracking-[-2px] text-[#111111] mt-8">
                        +18%
                      </h3>

                      <p className="text-[14px] text-gray-500 mt-2">Growth</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* REPORTS */}
          <div className="rounded-[38px] bg-white border border-gray-200 overflow-hidden mb-7">
            {/* Header */}
            <div className="px-8 py-7 border-b border-gray-100 flex items-center justify-between">
              <div>
                <h2 className="text-[30px] font-semibold tracking-[-1px] text-[#111111]">
                  Recent Reports
                </h2>

                <p className="text-[14px] text-gray-500 mt-2">
                  Latest generated analytics & financial reports
                </p>
              </div>

              <button className="h-11 px-5 rounded-2xl border border-gray-200 hover:border-orange-300 hover:text-orange-500 bg-white text-sm font-medium transition-all duration-300 cursor-pointer">
                View All
              </button>
            </div>

            {/* Reports List */}
            <div className="p-7 space-y-5">
              {reports.map((item, idx) => (
                <div
                  key={idx}
                  className="group relative flex flex-col xl:flex-row xl:items-center xl:justify-between gap-5 rounded-[30px] bg-[#fafafa] hover:bg-white border border-gray-100 hover:border-gray-200 transition-all duration-300 px-6 py-5"
                >
                  {/* LEFT */}
                  <div className="flex items-center gap-5">
                    <div className="w-16 h-16 rounded-3xl bg-[#eef4ff] flex items-center justify-center shrink-0">
                      <FileText className="w-7 h-7 text-blue-500" />
                    </div>

                    <div>
                      <h3 className="text-[20px] font-semibold tracking-[-0.5px] text-[#111111]">
                        {item.title}
                      </h3>

                      <div className="flex flex-wrap items-center gap-3 mt-3">
                        <div className="px-3 py-1 rounded-full bg-white border border-gray-200 text-[12px] text-gray-600 font-medium">
                          {item.category}
                        </div>

                        <span className="text-[13px] text-gray-500">
                          {item.date}
                        </span>

                        <span className="text-[13px] text-gray-400">
                          {item.size}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* RIGHT */}
                  <div className="flex items-center gap-4">
                    <div className="px-4 py-2 rounded-full bg-[#eefbf3] text-green-600 text-[13px] font-semibold">
                      {item.growth}
                    </div>

                    <button className="group/btn w-12 h-12 rounded-2xl border border-gray-200 bg-white hover:border-orange-300 flex items-center justify-center transition-all duration-300 cursor-pointer">
                      <Eye className="w-5 h-5 text-gray-500 group-hover/btn:text-orange-500" />
                    </button>

                    <button className="group/btn w-12 h-12 rounded-2xl bg-[#111111] hover:bg-orange-500 text-white flex items-center justify-center transition-all duration-300 cursor-pointer">
                      <Download className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* BOTTOM */}
          <div className="grid grid-cols-1 2xl:grid-cols-[1fr_430px] gap-6">
            {/* Analytics */}
            <div className="rounded-[38px] bg-white border border-gray-200 p-7">
              <div className="flex items-center justify-between mb-7">
                <div>
                  <h2 className="text-[28px] font-semibold tracking-[-1px] text-[#111111]">
                    Analytics Overview
                  </h2>

                  <p className="text-[14px] text-gray-500 mt-2">
                    Business growth performance metrics
                  </p>
                </div>

                <div className="w-14 h-14 rounded-2xl bg-[#fff4ec] flex items-center justify-center">
                  <PieChart className="w-7 h-7 text-orange-500" />
                </div>
              </div>

              <div className="space-y-7">
                {[
                  {
                    title: "Earnings Growth",
                    value: "82%",
                    width: "82%",
                    color: "bg-orange-500",
                  },

                  {
                    title: "Referral Conversion",
                    value: "74%",
                    width: "74%",
                    color: "bg-green-500",
                  },

                  {
                    title: "Network Expansion",
                    value: "91%",
                    width: "91%",
                    color: "bg-blue-500",
                  },
                ].map((item, idx) => (
                  <div key={idx}>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-[15px] text-gray-600 font-medium">
                        {item.title}
                      </span>

                      <span className="text-[14px] font-semibold text-[#111111]">
                        {item.value}
                      </span>
                    </div>

                    <div className="w-full h-[10px] rounded-full bg-gray-100 overflow-hidden">
                      <div
                        style={{ width: item.width }}
                        className={`h-full rounded-full ${item.color}`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="rounded-[38px] bg-white border border-gray-200 p-7">
              <h2 className="text-[28px] font-semibold tracking-[-1px] text-[#111111]">
                Quick Actions
              </h2>

              <p className="text-[14px] text-gray-500 mt-2">
                Manage reports instantly
              </p>

              <div className="space-y-4 mt-7">
                {[
                  {
                    title: "Export Full Reports",
                    desc: "Download all analytics reports",
                    icon: Download,
                    bg: "bg-[#fff4ec]",
                    color: "text-orange-500",
                  },

                  {
                    title: "View Analytics",
                    desc: "Open detailed insights dashboard",
                    icon: BarChart3,
                    bg: "bg-[#eef4ff]",
                    color: "text-blue-500",
                  },

                  {
                    title: "Generate New Report",
                    desc: "Create advanced report summary",
                    icon: ArrowUpRight,
                    bg: "bg-[#eefbf3]",
                    color: "text-green-500",
                  },
                ].map((item, idx) => (
                  <button
                    key={idx}
                    className="group w-full rounded-[24px] border border-gray-200 bg-[#fafafa] hover:bg-white hover:border-orange-300 px-5 py-4 transition-all duration-300 cursor-pointer"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div
                          className={`w-12 h-12 rounded-2xl ${item.bg} flex items-center justify-center shrink-0`}
                        >
                          <item.icon className={`w-5 h-5 ${item.color}`} />
                        </div>

                        <div className="text-left">
                          <h4 className="text-[15px] font-semibold text-[#111111]">
                            {item.title}
                          </h4>

                          <p className="text-[12px] text-gray-500 mt-1">
                            {item.desc}
                          </p>
                        </div>
                      </div>

                      <ArrowUpRight className="w-4 h-4 text-gray-400 group-hover:text-orange-500 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
