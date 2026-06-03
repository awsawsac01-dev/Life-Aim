"use client";

import React from "react";
import { DashboardSidebar } from "@/components/DashboardSidebar";
import { Button } from "@/components/ui/button";
import {
  TrendingUp,
  Wallet,
  Crown,
  Users,
  ArrowUpRight,
  Calendar,
  BarChart3,
  Download,
} from "lucide-react";

export default function EarningsInsightsPage() {
  const earnings = [
    {
      title: "Referral Income",
      amount: "₹48,500",
      growth: "+12%",
      color: "green",
    },

    {
      title: "Level Bonus",
      amount: "₹32,800",
      growth: "+8%",
      color: "orange",
    },

    {
      title: "Royalty Income",
      amount: "₹24,200",
      growth: "+18%",
      color: "purple",
    },

    {
      title: "Leadership Bonus",
      amount: "₹19,400",
      growth: "+6%",
      color: "blue",
    },
  ];

  const activities = [
    {
      title: "Referral Bonus Credited",
      amount: "+₹2,400",
      date: "Today, 10:24 AM",
    },

    {
      title: "Team Performance Bonus",
      amount: "+₹5,800",
      date: "Yesterday, 06:10 PM",
    },

    {
      title: "Royalty Bonus Received",
      amount: "+₹3,200",
      date: "12 March, 11:48 AM",
    },

    {
      title: "Matching Income",
      amount: "+₹4,900",
      date: "10 March, 08:15 AM",
    },
  ];

  return (
    <div className="flex min-h-screen bg-[#f4f6fb] -ml-70">
      <DashboardSidebar role="client" />

      {/* Main */}
      <main className="flex-1 overflow-auto">
        <div className="max-w-[1450px] mx-auto px-6 py-7">
          {/* Header */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 mb-7">
            <div>
              <h1 className="text-[32px] font-semibold tracking-tight text-[#111111]">
                Earnings Insights
              </h1>

              <p className="text-[14px] text-gray-500 mt-1.5">
                Track your earnings growth and income analytics.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <Button className="h-11 px-5 rounded-xl bg-black hover:bg-orange-500 text-white text-sm font-medium transition-all duration-300 cursor-pointer">
                <Calendar className="w-4 h-4 mr-2" />
                This Month
              </Button>

              <Button className="h-11 px-5 rounded-xl bg-black hover:bg-orange-500 text-white text-sm font-medium transition-all duration-300 cursor-pointer">
                <Download className="w-4 h-4 mr-2" />
                Export Report
              </Button>
            </div>
          </div>

          {/* Hero Card */}
          <div className="relative overflow-hidden rounded-[40px] border border-[#ececec] bg-white mb-7">
            {/* Background */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,115,0,0.10),transparent_28%)]" />

            <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(0,0,0,0.03),transparent_30%)]" />

            {/* Grid */}
            <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#111_1px,transparent_1px),linear-gradient(to_bottom,#111_1px,transparent_1px)] bg-[size:42px_42px]" />

            <div className="relative p-9">
              <div className="grid grid-cols-1 2xl:grid-cols-[1.15fr_0.85fr] gap-7 items-center">
                {/* LEFT */}
                <div>
                  {/* Badge */}
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#fff4ec] border border-orange-100 text-orange-600 text-[12px] font-semibold">
                    <TrendingUp className="w-4 h-4" />
                    Real-Time Earnings Analytics
                  </div>

                  {/* Heading */}
                  <div className="mt-8">
                    <h1 className="text-[78px] leading-[0.88] font-semibold tracking-[-5px] text-[#111111]">
                      Earnings
                      <br />
                      Insights
                    </h1>

                    <div className="flex items-center gap-3 mt-5">
                      <div className="w-16 h-[3px] rounded-full bg-orange-500" />

                      <p className="text-[15px] text-gray-500 font-medium">
                        Advanced income tracking dashboard
                      </p>
                    </div>
                  </div>

                  {/* Amount */}
                  <div className="mt-10">
                    <p className="text-[14px] text-gray-500">
                      Total Earnings This Month
                    </p>

                    <div className="flex items-end gap-4 mt-3">
                      <h2 className="text-[68px] font-semibold tracking-[-4px] text-[#111111]">
                        ₹1,24,500
                      </h2>

                      <div className="mb-3 px-4 py-2 rounded-full bg-green-100 text-green-600 text-[12px] font-semibold">
                        +18.4%
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-4 mt-10">
                    <button className="group h-[54px] px-8 rounded-2xl bg-[#111111] hover:bg-orange-500 text-white text-sm font-medium transition-all duration-300 cursor-pointer flex items-center gap-3">
                      Export Report
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>

                    <button className="h-[54px] px-8 rounded-2xl bg-white border border-gray-200 hover:border-orange-300 hover:text-orange-500 text-[#111111] text-sm font-medium transition-all duration-300 cursor-pointer">
                      View Analytics
                    </button>
                  </div>
                </div>

                {/* RIGHT SIDE */}
                <div className="grid grid-cols-2 gap-5">
                  {/* Wallet */}
                  <div className="relative overflow-hidden rounded-[32px]  bg-[#fafafa] p-7">
                    <div className="absolute top-0 right-0 w-[140px] h-[140px] bg-orange-500/20 blur-3xl rounded-full" />

                    <div className="relative">
                      <div className="w-14 h-14 rounded-2xl bg-black flex items-center justify-center">
                        <Wallet className="w-7 h-7 text-orange-400" />
                      </div>

                      <h3 className="text-[42px] font-semibold tracking-[-2px] text-black mt-8">
                        ₹38K
                      </h3>

                      <p className="text-[14px] text-black mt-2">
                        Wallet Balance
                      </p>

                      <div className="w-full h-[6px] rounded-full bg-white/10 mt-7 overflow-hidden">
                        <div className="w-[78%] h-full rounded-full bg-orange-400" />
                      </div>
                    </div>
                  </div>

                  {/* Team */}
                  <div className="relative overflow-hidden rounded-[32px] bg-[#fafafa] border border-gray-100 p-7">
                    <div className="absolute top-0 right-0 w-[120px] h-[120px] bg-blue-100 blur-3xl opacity-60 rounded-full" />

                    <div className="relative">
                      <div className="w-14 h-14 rounded-2xl bg-[#eef4ff] flex items-center justify-center">
                        <Users className="w-7 h-7 text-blue-500" />
                      </div>

                      <h3 className="text-[42px] font-semibold tracking-[-2px] text-[#111111] mt-8">
                        248
                      </h3>

                      <p className="text-[14px] text-gray-500 mt-2">
                        Team Members
                      </p>

                      <div className="w-full h-[6px] rounded-full bg-gray-100 mt-7 overflow-hidden">
                        <div className="w-[64%] h-full rounded-full bg-blue-500" />
                      </div>
                    </div>
                  </div>

                  {/* Royalty */}
                  <div className="col-span-2 relative overflow-hidden rounded-[32px] bg-gradient-to-r from-[#fff7f0] to-[#fffdf9] border border-orange-100 p-7">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-5">
                        <div className="w-16 h-16 rounded-3xl bg-white border border-orange-100 flex items-center justify-center">
                          <Crown className="w-8 h-8 text-orange-500" />
                        </div>

                        <div>
                          <h3 className="text-[26px] font-semibold tracking-[-1px] text-[#111111]">
                            Royalty Earnings
                          </h3>

                          <p className="text-[14px] text-gray-500 mt-2">
                            Highest performing income source this month
                          </p>
                        </div>
                      </div>

                      <h2 className="text-[42px] font-semibold tracking-[-2px] text-orange-500">
                        ₹24K
                      </h2>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 mb-6">
            {earnings.map((item, idx) => (
              <div
                key={idx}
                className="rounded-[30px] border border-white/60 bg-white/90 backdrop-blur-xl p-6"
              >
                <div className="flex items-center justify-between">
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                      item.color === "green"
                        ? "bg-[#eefbf3]"
                        : item.color === "orange"
                          ? "bg-[#fff4ec]"
                          : item.color === "purple"
                            ? "bg-[#f7efff]"
                            : "bg-[#eef4ff]"
                    }`}
                  >
                    {item.color === "green" ? (
                      <TrendingUp className="w-6 h-6 text-green-500" />
                    ) : item.color === "orange" ? (
                      <ArrowUpRight className="w-6 h-6 text-orange-500" />
                    ) : item.color === "purple" ? (
                      <Crown className="w-6 h-6 text-purple-500" />
                    ) : (
                      <BarChart3 className="w-6 h-6 text-blue-500" />
                    )}
                  </div>

                  <span
                    className={`text-[12px] font-medium ${
                      item.color === "green"
                        ? "text-green-500"
                        : item.color === "orange"
                          ? "text-orange-500"
                          : item.color === "purple"
                            ? "text-purple-500"
                            : "text-blue-500"
                    }`}
                  >
                    {item.growth}
                  </span>
                </div>

                <div className="mt-6">
                  <p className="text-[14px] text-gray-500">{item.title}</p>

                  <h3 className="text-[32px] font-semibold tracking-tight text-[#111111] mt-2">
                    {item.amount}
                  </h3>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom */}
          <div className="grid grid-cols-1 xl:grid-cols-[1fr_380px] gap-6">
            {/* Activity */}
            <div className="rounded-[30px] border border-white/60 bg-white/90 backdrop-blur-xl p-6">
              <div className="flex items-center justify-between mb-7">
                <div>
                  <h2 className="text-[24px] font-semibold tracking-tight text-[#111111]">
                    Recent Earnings
                  </h2>

                  <p className="text-[13px] text-gray-500 mt-1">
                    Latest credited income activities
                  </p>
                </div>
                <Button className="h-11 px-5 rounded-xl bg-black hover:bg-orange-500 text-white text-sm font-medium transition-all duration-300 cursor-pointer">
                  View All
                </Button>
              </div>

              <div className="space-y-4">
                {activities.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between rounded-2xl border border-gray-100 bg-[#fafafa] px-5 py-4"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-[#eefbf3] flex items-center justify-center">
                        <TrendingUp className="w-5 h-5 text-green-500" />
                      </div>

                      <div>
                        <h3 className="text-[15px] font-medium text-[#111111]">
                          {item.title}
                        </h3>

                        <p className="text-[13px] text-gray-500 mt-1">
                          {item.date}
                        </p>
                      </div>
                    </div>

                    <h3 className="text-[17px] font-semibold text-green-500">
                      {item.amount}
                    </h3>
                  </div>
                ))}
              </div>
            </div>

            {/* Right */}
            <div className="space-y-6">
              {/* Performance */}
              <div className="rounded-[30px] border border-white/60 bg-white/90 backdrop-blur-xl p-6">
                <h3 className="text-[20px] font-semibold text-[#111111] mb-5">
                  Performance
                </h3>

                <div className="space-y-5">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[14px] text-gray-500">
                        Monthly Target
                      </span>

                      <span className="text-[14px] font-medium text-[#111111]">
                        82%
                      </span>
                    </div>

                    <div className="w-full h-3 rounded-full bg-gray-100 overflow-hidden">
                      <div className="w-[82%] h-full rounded-full bg-orange-500" />
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[14px] text-gray-500">
                        Team Growth
                      </span>

                      <span className="text-[14px] font-medium text-[#111111]">
                        68%
                      </span>
                    </div>

                    <div className="w-full h-3 rounded-full bg-gray-100 overflow-hidden">
                      <div className="w-[68%] h-full rounded-full bg-green-500" />
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[14px] text-gray-500">
                        Referral Success
                      </span>

                      <span className="text-[14px] font-medium text-[#111111]">
                        91%
                      </span>
                    </div>

                    <div className="w-full h-3 rounded-full bg-gray-100 overflow-hidden">
                      <div className="w-[91%] h-full rounded-full bg-blue-500" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="rounded-[34px] border border-gray-200 bg-white p-7">
                {/* Header */}
                <div className="flex items-start justify-between mb-7">
                  <div>
                    <h3 className="text-[24px] font-semibold tracking-[-1px] text-[#111111]">
                      Quick Actions
                    </h3>

                    <p className="text-[13px] text-gray-500 mt-2 leading-relaxed">
                      Manage your earnings and analytics instantly
                    </p>
                  </div>

                  <div className="w-12 h-12 rounded-2xl bg-[#fff4ec] flex items-center justify-center">
                    <Wallet className="w-5 h-5 text-orange-500" />
                  </div>
                </div>

                {/* Actions */}
                <div className="space-y-4">
                  {/* Withdraw */}
                  <button className="group w-full rounded-[24px] border border-gray-200 bg-[#fafafa] hover:bg-white hover:border-orange-300 px-5 py-4 transition-all duration-300 cursor-pointer">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-[#fff4ec] flex items-center justify-center shrink-0">
                          <ArrowUpRight className="w-5 h-5 text-orange-500" />
                        </div>

                        <div className="text-left">
                          <h4 className="text-[15px] font-semibold text-[#111111]">
                            Withdraw Earnings
                          </h4>

                          <p className="text-[12px] text-gray-500 mt-1">
                            Transfer balance to your bank
                          </p>
                        </div>
                      </div>

                      <ArrowUpRight className="w-4 h-4 text-gray-400 group-hover:text-orange-500 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </button>

                  {/* Download */}
                  <button className="group w-full rounded-[24px] border border-gray-200 bg-[#fafafa] hover:bg-white hover:border-blue-300 px-5 py-4 transition-all duration-300 cursor-pointer">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-[#eef4ff] flex items-center justify-center shrink-0">
                          <Download className="w-5 h-5 text-blue-500" />
                        </div>

                        <div className="text-left">
                          <h4 className="text-[15px] font-semibold text-[#111111]">
                            Download Insights
                          </h4>

                          <p className="text-[12px] text-gray-500 mt-1">
                            Export monthly earnings report
                          </p>
                        </div>
                      </div>

                      <ArrowUpRight className="w-4 h-4 text-gray-400 group-hover:text-blue-500 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </button>

                  {/* Analytics */}
                  <button className="group w-full rounded-[24px] border border-gray-200 bg-[#fafafa] hover:bg-white hover:border-green-300 px-5 py-4 transition-all duration-300 cursor-pointer">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-[#eefbf3] flex items-center justify-center shrink-0">
                          <BarChart3 className="w-5 h-5 text-green-500" />
                        </div>

                        <div className="text-left">
                          <h4 className="text-[15px] font-semibold text-[#111111]">
                            View Full Analytics
                          </h4>

                          <p className="text-[12px] text-gray-500 mt-1">
                            Open detailed performance insights
                          </p>
                        </div>
                      </div>

                      <ArrowUpRight className="w-4 h-4 text-gray-400 group-hover:text-green-500 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
