"use client";

import React, { useState } from "react";
import CountUp from "react-countup";
import { DashboardSidebar } from "@/components/DashboardSidebar";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/app/context/AuthContext";
import Lottie from "lottie-react";
import dashboardAnimation from "@/public/animations/heroAnimation.json";
import incomeAnimation from "@/public/animations/income.json";
import {
  ArrowUpRight,
  BarChart3,
  Bell,
  ChevronRight,
  Copy,
  Crown,
  CreditCard,
  Gift,
  IndianRupee,
  ChevronDown,
  Network,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Target,
  TrendingUp,
  Trophy,
  Users,
  Wallet,
  Activity,
  Layers3,
  CircleDollarSign,
} from "lucide-react";

export default function ClientDashboard() {
  const { user } = useAuth();
  const [selectedCard, setSelectedCard] = useState<any>(null);
  const [showStatsDropdown, setShowStatsDropdown] = useState(false);
  const topStats = [
    {
      title: "Total Income",
      value: 124500,
      prefix: "₹",
      growth: "+12%",
      icon: <TrendingUp className="w-6 h-6 text-green-500" />,
      bg: "bg-green-50",
    },

    {
      title: "Wallet Balance",
      value: 18750,
      prefix: "₹",
      growth: "Available",
      icon: <Wallet className="w-6 h-6 text-violet-500" />,
      bg: "bg-violet-50",
    },

    {
      title: "Direct Team",
      value: 56,
      prefix: "",
      growth: "+8 This Week",
      icon: <Users className="w-6 h-6 text-orange-500" />,
      bg: "bg-orange-50",
    },

    {
      title: "Total Network",
      value: 248,
      prefix: "",
      growth: "+24 Active",
      icon: <Network className="w-6 h-6 text-blue-500" />,
      bg: "bg-blue-50",
    },
  ];

  const incomeCards = [
    {
      title: "Matching Income",
      amount: "₹24,500",
      badge: "ACTIVE",
      badgeColor: "bg-green-50 text-green-600",
      icon: <Crown className="w-5 h-5 text-green-500" />,
      bg: "bg-green-50",
    },

    {
      title: "Royalty Income",
      amount: "₹12,800",
      badge: "BONUS",
      badgeColor: "bg-orange-50 text-orange-500",
      icon: <Gift className="w-5 h-5 text-orange-500" />,
      bg: "bg-orange-50",
    },

    {
      title: "Sponsor Income",
      amount: "₹8,420",
      badge: "WEEKLY",
      badgeColor: "bg-blue-50 text-blue-500",
      icon: <BarChart3 className="w-5 h-5 text-blue-500" />,
      bg: "bg-blue-50",
    },

    {
      title: "Shopping Cashback",
      amount: "₹3,250",
      badge: "CASHBACK",
      badgeColor: "bg-violet-50 text-violet-500",
      icon: <ShoppingBag className="w-5 h-5 text-violet-500" />,
      bg: "bg-violet-50",
    },
  ];

  const quickActions = [
    {
      title: "Fund Request",
      icon: <IndianRupee className="w-5 h-5 text-orange-500" />,
      bg: "bg-orange-50",
    },

    {
      title: "Wallet Statement",
      icon: <Wallet className="w-5 h-5 text-violet-500" />,
      bg: "bg-violet-50",
    },

    {
      title: "KYC Verification",
      icon: <ShieldCheck className="w-5 h-5 text-green-500" />,
      bg: "bg-green-50",
    },

    {
      title: "View Network",
      icon: <Network className="w-5 h-5 text-blue-500" />,
      bg: "bg-blue-50",
    },
  ];

  const recentTransactions = [
    {
      title: "Matching Income Credited",
      amount: "+ ₹2,500",
      status: "success",
      date: "Today",
    },

    {
      title: "Fund Request Submitted",
      amount: "₹5,000",
      status: "pending",
      date: "Yesterday",
    },

    {
      title: "Product Purchase",
      amount: "- ₹1,200",
      status: "debit",
      date: "2 days ago",
    },
  ];

  return (
    <div className="flex min-h-screen bg-[#f5f7fb] -ml-70">
      <DashboardSidebar role="client" />

      {/* Main */}
      <main className="flex-1 overflow-auto">
        <div className="max-w-[1600px] mx-auto px-6 lg:px-8 py-7">
          {/* Header */}
          <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-12 mb-12">
            {/* LEFT */}
            <div className="flex-1 max-w-5xl">
              {/* TOP LABEL */}
              <div className="inline-flex items-center gap-2 rounded-full border border-[#eceff3] bg-white px-5 py-2">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />

                <span className="text-[11px] uppercase tracking-[0.22em] font-medium text-[#111827]">
                  Business Overview
                </span>
              </div>

              {/* HEADING */}
              <div className="mt-8">
                <h1 className="text-[54px] md:text-[78px] leading-[0.9] tracking-[-5px] font-[800] text-[#111827]">
                  Welcome Back
                  <span className="text-orange-500">.</span>
                </h1>

                {/* DESCRIPTION */}
                <p className="text-[15px] text-gray-500 leading-relaxed mt-7 max-w-3xl">
                  Monitor your business growth, wallet activities, referrals,
                  income reports and network performance with real-time
                  analytics and clean enterprise dashboards.
                </p>
              </div>

              {/* STATS */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-12">
                {/* CARD */}
                <div className="group relative  p-6 ">
                  {/* TOP LINE */}
                  <div className="absolute top-0 left-0 h-[3px] w-0 rounded-full bg-orange-500 transition-all duration-500 group-hover:w-full" />

                  {/* LABEL */}
                  <p className="text-[11px] uppercase tracking-[0.18em] text-gray-400">
                    Total Income
                  </p>

                  {/* VALUE */}
                  <div className="flex items-end gap-1 mt-6">
                    <span className="text-[24px] font-[700] text-orange-500">
                      ₹
                    </span>

                    <h3 className="text-[44px] leading-none tracking-[-3px] font-[800] text-[#111827]">
                      <CountUp end={124500} duration={2.5} separator="," />
                    </h3>
                  </div>

                  {/* FOOTER */}
                  <div className="mt-7 pt-5 border-t border-[#f3f4f6] flex items-center justify-between">
                    <span className="text-[12px] text-gray-500">
                      Monthly Growth
                    </span>

                    <span className="text-[13px] font-medium text-green-600">
                      +18.4%
                    </span>
                  </div>
                </div>

                {/* CARD */}
                <div className="group relative p-6 ">
                  {/* TOP LINE */}
                  <div className="absolute top-0 left-0 h-[3px] w-0 rounded-full bg-black transition-all duration-500 group-hover:w-full" />

                  {/* LABEL */}
                  <p className="text-[11px] uppercase tracking-[0.18em] text-gray-400">
                    Active Members
                  </p>

                  {/* VALUE */}
                  <div className="mt-6">
                    <h3 className="text-[44px] leading-none tracking-[-3px] font-[800] text-[#111827]">
                      <CountUp end={248} duration={2} />
                    </h3>
                  </div>

                  {/* FOOTER */}
                  <div className="mt-7 pt-5 border-t border-[#f3f4f6] flex items-center justify-between">
                    <span className="text-[12px] text-gray-500">
                      Network Status
                    </span>

                    <span className="text-[13px] font-medium text-orange-500">
                      Highly Active
                    </span>
                  </div>
                </div>

                {/* CARD */}
                <div className="group relative  p-6 ">
                  {/* TOP LINE */}
                  <div className="absolute top-0 left-0 h-[3px] w-0 rounded-full bg-orange-500 transition-all duration-500 group-hover:w-full" />

                  {/* LABEL */}
                  <p className="text-[11px] uppercase tracking-[0.18em] text-gray-400">
                    Wallet Balance
                  </p>

                  {/* VALUE */}
                  <div className="flex items-end gap-1 mt-6">
                    <span className="text-[24px] font-[700] text-orange-500">
                      ₹
                    </span>

                    <h3 className="text-[44px] leading-none tracking-[-3px] font-[800] text-[#111827]">
                      <CountUp end={18750} duration={2.5} separator="," />
                    </h3>
                  </div>

                  {/* FOOTER */}
                  <div className="mt-7 pt-5 border-t border-[#f3f4f6] flex items-center justify-between">
                    <span className="text-[12px] text-gray-500">
                      Wallet Status
                    </span>

                    <span className="text-[13px] font-medium text-green-600">
                      Active
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT */}
            <div className="flex flex-col items-center xl:items-end gap-8 shrink-0  -mt-20">
              {/* LOTTIE */}
              <div className="relative w-[320px] h-[320px] flex items-center justify-center">
                <div className="absolute inset-0 rounded-full bg-orange-100 blur-3xl opacity-70" />

                <div className="relative z-10 w-full h-full flex items-center justify-center -mt-10">
                  <Lottie
                    animationData={incomeAnimation}
                    loop={true}
                    className="w-[220px] h-[220px]"
                  />
                </div>
              </div>

              {/* BUTTONS */}
              <div className="flex flex-wrap justify-center xl:justify-end gap-4 w-full">
                {/* BUTTON */}
                <Button className="group relative overflow-hidden h-13 px-7 rounded-[20px] bg-[#111827] hover:bg-[#111827] text-white">
                  {/* FILL EFFECT */}
                  <span className="absolute inset-0 overflow-hidden rounded-[20px]">
                    <span className="absolute left-[-130%] top-0 h-[260%] w-[220%] rotate-[20deg] bg-orange-500 transition-all duration-700 ease-out group-hover:left-[-10%]" />
                  </span>

                  {/* CONTENT */}
                  <span className="relative z-10 flex items-center gap-2 text-[14px] font-semibold">
                    Income Reports
                    <ArrowUpRight className="w-4 h-4 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </span>
                </Button>

                {/* BUTTON */}
                <Button
                  variant="outline"
                  className="group h-13 px-7 rounded-[20px] border border-[#e5e7eb] bg-white hover:bg-white hover:border-orange-300 transition-all duration-300"
                >
                  <span className="flex items-center gap-2 text-[14px] font-semibold text-[#111827]">
                    Download PDF
                    <ArrowUpRight className="w-4 h-4 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-white" />
                  </span>
                </Button>
              </div>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-[34px] border border-[#edf0f5] bg-white/90 backdrop-blur-xl shadow-[0_15px_60px_rgba(15,23,42,0.04)]">
            {/* TOP GLOW */}
            <div className="absolute top-0 right-0 w-[220px] h-[220px] bg-gradient-to-br from-orange-50 via-transparent to-transparent rounded-full" />

            {/* HEADER */}
          </div>
          {/* Hero Section */}
          <div className="grid grid-cols-1 2xl:grid-cols-[1.2fr_0.8fr] items-center gap-8 mb-8 -mt-40">
            {/* Left Lottie */}
            <div className="flex items-center justify-center w-full h-full">
              <Lottie
                animationData={dashboardAnimation}
                loop={true}
                className="w-full max-w-[650px] h-[650px]"
              />
            </div>

            {/* Right Side */}
            <div className="flex flex-col justify-center h-full">
              {/* Referral Card */}
              <div className="rounded-[34px] border border-[#eceff3] bg-white p-7 shadow-sm">
                <div className="flex items-center justify-between mb-5">
                  <div>
                    <p className="text-sm text-gray-400 font-medium">
                      Referral Program
                    </p>

                    <h3 className="text-[26px] font-black text-[#111827] mt-1">
                      Invite & Earn
                    </h3>
                  </div>

                  <div className="w-12 h-12 rounded-2xl bg-[#f4f4f5] flex items-center justify-center">
                    <Users className="w-5 h-5 text-[#111827]" />
                  </div>
                </div>

                <div className="rounded-2xl border border-[#eceff3] bg-[#fafafa] p-4 flex items-center gap-3">
                  <p className="flex-1 truncate text-sm text-gray-500">
                    https://lifeaim.com/ref/usman123
                  </p>

                  <button className="w-10 h-10 rounded-xl bg-[#111827] text-white flex items-center justify-center">
                    <Copy className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Stats */}
          {/* Stats + Income Combined */}
          {/* SINGLE SMALL CARD */}

          {/* PV + Team Matrix */}
          <div className="grid grid-cols-1 xl:grid-cols-[1fr_1fr] gap-5 mb-7">
            {/* PV */}
            <div className="rounded-[30px] border border-gray-100 bg-white p-6 shadow-[0_10px_40px_rgba(0,0,0,0.03)]">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-[28px] font-black text-black">
                    PV Summary
                  </h2>

                  <p className="text-sm text-gray-500 mt-1">
                    Business performance overview
                  </p>
                </div>

                <div className="w-12 h-12 rounded-2xl bg-orange-50 flex items-center justify-center">
                  <Layers3 className="w-5 h-5 text-orange-500" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {[
                  {
                    title: "Total PV",
                    value: "12,580",
                  },

                  {
                    title: "Remaining PV",
                    value: "2,240",
                  },

                  {
                    title: "Left PV",
                    value: "5,170",
                  },

                  {
                    title: "Right PV",
                    value: "5,170",
                  },
                ].map((item, idx) => (
                  <div key={idx} className="rounded-2xl bg-[#fafafa] p-5">
                    <p className="text-sm text-gray-500">{item.title}</p>

                    <h3 className="text-[28px] font-black text-black mt-3">
                      {item.value}
                    </h3>
                  </div>
                ))}
              </div>
            </div>

            {/* Team Matrix */}
            <div className="rounded-[30px] border border-gray-100 bg-white p-6 shadow-[0_10px_40px_rgba(0,0,0,0.03)]">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-[28px] font-black text-black">
                    Team Matrix
                  </h2>

                  <p className="text-sm text-gray-500 mt-1">
                    Left and right business analytics
                  </p>
                </div>

                <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center">
                  <Users className="w-5 h-5 text-blue-500" />
                </div>
              </div>

              <div className="space-y-4">
                {[
                  {
                    title: "Left Team",
                    value: "124 Members",
                    color: "bg-orange-500",
                  },

                  {
                    title: "Right Team",
                    value: "124 Members",
                    color: "bg-blue-500",
                  },

                  {
                    title: "Active Members",
                    value: "198 Members",
                    color: "bg-green-500",
                  },
                ].map((item, idx) => (
                  <div key={idx} className="rounded-2xl bg-[#fafafa] p-5">
                    <div className="flex items-center justify-between mb-3">
                      <p className="text-sm font-medium text-black">
                        {item.title}
                      </p>

                      <p className="text-sm font-semibold text-gray-600">
                        {item.value}
                      </p>
                    </div>

                    <div className="w-full h-3 rounded-full bg-gray-200 overflow-hidden">
                      <div
                        className={`h-full rounded-full ${item.color} w-[72%]`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom */}
          <div className="grid grid-cols-1 xl:grid-cols-[1.25fr_0.75fr] gap-4 items-start">
            {/* Transactions */}
            <div className="rounded-[30px] border border-gray-100 bg-white p-6 shadow-[0_10px_40px_rgba(0,0,0,0.03)]">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-[28px] font-black text-black">
                    Recent Transactions
                  </h2>

                  <p className="text-sm text-gray-500 mt-1">
                    Wallet and income activities
                  </p>
                </div>

                <button className="text-sm font-semibold text-orange-500 hover:text-orange-600 transition-all duration-300">
                  View All
                </button>
              </div>

              <div className="space-y-4">
                {recentTransactions.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between rounded-2xl border border-gray-100 bg-[#fafafa] px-5 py-5 hover:bg-white transition-all duration-300"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-11 h-11 rounded-2xl bg-orange-50 flex items-center justify-center">
                        <CircleDollarSign className="w-5 h-5 text-orange-500" />
                      </div>

                      <div>
                        <p className="text-[15px] font-semibold text-black">
                          {item.title}
                        </p>

                        <p className="text-sm text-gray-500 mt-1">
                          {item.date}
                        </p>
                      </div>
                    </div>

                    <div className="text-right">
                      <h4
                        className={`text-[15px] font-bold ${
                          item.status === "success"
                            ? "text-green-500"
                            : item.status === "pending"
                              ? "text-orange-500"
                              : "text-red-500"
                        }`}
                      >
                        {item.amount}
                      </h4>

                      <p className="text-xs text-gray-500 mt-1">
                        {item.status}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Side */}
            <div className="space-y-5">
              {/* Quick Actions */}
              <div className="rounded-[30px] border border-gray-100 bg-white p-6 shadow-[0_10px_40px_rgba(0,0,0,0.03)]">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-[26px] font-black text-black">
                      Quick Actions
                    </h2>

                    <p className="text-sm text-gray-500 mt-1">
                      Manage your dashboard
                    </p>
                  </div>

                  <div className="w-12 h-12 rounded-2xl bg-orange-50 flex items-center justify-center">
                    <Target className="w-5 h-5 text-orange-500" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {quickActions.map((item, idx) => (
                    <button
                      key={idx}
                      className="group rounded-2xl border border-gray-100 bg-[#fafafa] hover:bg-white hover:border-orange-200 p-5 transition-all duration-300 text-left"
                    >
                      <div
                        className={`w-12 h-12 rounded-2xl ${item.bg} flex items-center justify-center mb-4`}
                      >
                        {item.icon}
                      </div>

                      <h3 className="text-[15px] font-semibold text-black">
                        {item.title}
                      </h3>
                    </button>
                  ))}
                </div>
              </div>

              {/* Notifications */}
              <div className="rounded-[30px] border border-gray-100 bg-white p-6 shadow-[0_10px_40px_rgba(0,0,0,0.03)]">
                <div className="flex items-center justify-between mb-5">
                  <div>
                    <h2 className="text-[24px] font-black text-black">
                      Notifications
                    </h2>

                    <p className="text-sm text-gray-500 mt-1">
                      Latest alerts and updates
                    </p>
                  </div>

                  <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center">
                    <Bell className="w-5 h-5 text-blue-500" />
                  </div>
                </div>

                <div className="space-y-4">
                  {[
                    "Your KYC verification has been approved",
                    "Royalty income credited successfully",
                    "Withdrawal request is processing",
                  ].map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-3 rounded-2xl bg-[#fafafa] p-4"
                    >
                      <div className="w-2 h-2 rounded-full bg-orange-500 mt-2" />

                      <p className="text-sm text-gray-600 leading-relaxed">
                        {item}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Wallet */}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
