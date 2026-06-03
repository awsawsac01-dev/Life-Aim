"use client";

import React, { useState } from "react";

import {
  ArrowDownLeft,
  ArrowUpRight,
  Calendar,
  CreditCard,
  Download,
  Filter,
  Search,
  Wallet,
  TrendingUp,
  Receipt,
  ChevronRight,
} from "lucide-react";

import { DashboardSidebar } from "@/components/DashboardSidebar";

import { Button } from "@/components/ui/button";

export default function WalletStatementPage() {
  const [activeFilter, setActiveFilter] = useState("all");

  const transactions = [
    {
      title: "Matching Income Credited",
      date: "18 May 2026",
      amount: "+ ₹2,500",
      status: "Credit",
      color: "text-green-600",
      icon: <ArrowDownLeft className="w-5 h-5 text-green-600" />,
    },

    {
      title: "Fund Withdrawal",
      date: "17 May 2026",
      amount: "- ₹5,000",
      status: "Debit",
      color: "text-orange-500",
      icon: <ArrowUpRight className="w-5 h-5 text-orange-500" />,
    },

    {
      title: "Royalty Bonus",
      date: "16 May 2026",
      amount: "+ ₹8,420",
      status: "Credit",
      color: "text-green-600",
      icon: <ArrowDownLeft className="w-5 h-5 text-green-600" />,
    },

    {
      title: "Product Purchase",
      date: "15 May 2026",
      amount: "- ₹1,200",
      status: "Debit",
      color: "text-orange-500",
      icon: <ArrowUpRight className="w-5 h-5 text-orange-500" />,
    },

    {
      title: "Referral Commission",
      date: "14 May 2026",
      amount: "+ ₹3,850",
      status: "Credit",
      color: "text-green-600",
      icon: <ArrowDownLeft className="w-5 h-5 text-green-600" />,
    },
  ];

  return (
    <div className="flex min-h-screen bg-white -ml-70">
      <DashboardSidebar role="client" />

      {/* MAIN */}
      <main className="flex-1 overflow-auto">
        <div className="max-w-[1600px] mx-auto px-6 lg:px-8 py-7">
          {/* HEADER */}
          <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-6 mb-8">
            {/* LEFT */}
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#eceff3] bg-white px-4 py-2 mb-5">
                <div className="w-2 h-2 rounded-full bg-orange-500" />

                <span className="text-[13px] font-medium text-[#111111]">
                  Wallet Analytics
                </span>
              </div>

              <h1 className="text-[42px] font-[700] tracking-[-1px] text-[#111111] leading-none">
                Wallet Statement
              </h1>

              <p className="text-[15px] text-gray-500 mt-4 max-w-2xl leading-relaxed">
                View wallet transactions, income credits, withdrawals and
                financial activity.
              </p>
            </div>

            {/* BUTTONS */}
            <div className="flex flex-wrap gap-3">
              <Button className="group relative overflow-hidden h-11 px-6 rounded-2xl border border-[#eceff3] bg-white text-[#111111] hover:text-white text-sm font-medium transition-all duration-500">
                <span className="absolute inset-0 overflow-hidden rounded-2xl">
                  <span className="absolute bottom-0 left-0 w-full h-0 bg-orange-500 transition-all duration-500 ease-in-out group-hover:h-full" />
                </span>

                <span className="relative z-10 flex items-center gap-2">
                  Download PDF
                  <Download className="w-4 h-4" />
                </span>
              </Button>

              <Button className="group relative overflow-hidden h-11 px-6 rounded-2xl border border-[#eceff3] bg-white text-[#111111] hover:text-white text-sm font-medium transition-all duration-500">
                <span className="absolute inset-0 overflow-hidden rounded-2xl">
                  <span className="absolute bottom-0 left-0 w-full h-0 bg-orange-500 transition-all duration-500 ease-in-out group-hover:h-full" />
                </span>

                <span className="relative z-10 flex items-center gap-2">
                  Export Excel
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </Button>
            </div>
          </div>

          {/* TOP CARDS */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 mb-7">
            {[
              {
                title: "Wallet Balance",
                amount: "₹18,750",
                icon: <Wallet className="w-5 h-5 text-[#111111]" />,
                status: "ACTIVE",
              },

              {
                title: "Total Credits",
                amount: "₹1,24,500",
                icon: <ArrowDownLeft className="w-5 h-5 text-green-600" />,
                status: "+12%",
              },

              {
                title: "Total Debits",
                amount: "₹52,800",
                icon: <ArrowUpRight className="w-5 h-5 text-orange-500" />,
                status: "-4%",
              },

              {
                title: "Transactions",
                amount: "248",
                icon: <Receipt className="w-5 h-5 text-blue-500" />,
                status: "+28",
              },
            ].map((card, idx) => (
              <div
                key={idx}
                className="rounded-[26px] border border-[#eceff3] bg-white p-6"
              >
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-xl border border-[#eceff3] bg-[#fafafa] flex items-center justify-center">
                    {card.icon}
                  </div>

                  <span className="text-[12px] font-medium text-gray-500">
                    {card.status}
                  </span>
                </div>

                <div className="mt-7">
                  <p className="text-[14px] text-gray-500">{card.title}</p>

                  <h2 className="text-[34px] font-[700] tracking-[-1px] text-[#111111] mt-3">
                    {card.amount}
                  </h2>
                </div>
              </div>
            ))}
          </div>

          {/* MAIN GRID */}
          <div className="grid grid-cols-1 xl:grid-cols-[1fr_370px] gap-5">
            {/* LEFT */}
            <div className="rounded-[30px] border border-[#eceff3] bg-white p-7">
              {/* FILTERS */}
              <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-5 mb-8">
                {/* SEARCH */}
                <div className="relative w-full xl:max-w-md">
                  <Search className="w-5 h-5 text-gray-400 absolute top-1/2 left-5 -translate-y-1/2" />

                  <input
                    type="text"
                    placeholder="Search transactions..."
                    className="w-full h-13 rounded-2xl border border-black bg-white pl-14 pr-5 text-black placeholder:text-gray-500 outline-none transition-all duration-300 focus:border-black"
                  />
                </div>

                {/* FILTER BUTTONS */}
                <div className="flex flex-wrap gap-3">
                  {["all", "credit", "debit", "bonus"].map((filter) => (
                    <button
                      key={filter}
                      onClick={() => setActiveFilter(filter)}
                      className={`h-11 px-5 rounded-2xl text-sm font-medium capitalize transition-all duration-300 ${
                        activeFilter === filter
                          ? "border border-orange-500 text-orange-500"
                          : "border border-[#eceff3] text-gray-500 hover:border-orange-300 hover:text-orange-500"
                      }`}
                    >
                      {filter}
                    </button>
                  ))}
                </div>
              </div>

              {/* HEADER */}
              <div className="flex items-center justify-between mb-7">
                <div>
                  <h2 className="text-[28px] font-[700] tracking-[-1px] text-[#111111]">
                    Recent Transactions
                  </h2>

                  <p className="text-[14px] text-gray-500 mt-2">
                    Wallet transaction history overview
                  </p>
                </div>

                <button className="w-11 h-11 rounded-xl border border-[#eceff3] bg-white hover:border-orange-300 flex items-center justify-center transition-all duration-300">
                  <Filter className="w-5 h-5 text-[#111111]" />
                </button>
              </div>

              {/* TRANSACTIONS */}
              <div className="space-y-4">
                {transactions.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col md:flex-row md:items-center md:justify-between gap-5 rounded-[20px] border border-[#eceff3] hover:border-orange-200 transition-all duration-300 px-6 py-5"
                  >
                    {/* LEFT */}
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl border border-[#eceff3] bg-[#fafafa] flex items-center justify-center">
                        {item.icon}
                      </div>

                      <div>
                        <h3 className="text-[15px] font-[700] text-[#111111]">
                          {item.title}
                        </h3>

                        <div className="flex items-center gap-2 mt-2">
                          <Calendar className="w-4 h-4 text-gray-400" />

                          <p className="text-[13px] text-gray-500">
                            {item.date}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* RIGHT */}
                    <div className="flex items-center gap-5">
                      <span
                        className={`px-3 py-1 rounded-full text-[12px] font-medium ${
                          item.status === "Credit"
                            ? "border border-green-200 text-green-600"
                            : "border border-orange-200 text-orange-500"
                        }`}
                      >
                        {item.status}
                      </span>

                      <h3 className={`text-[17px] font-[700] ${item.color}`}>
                        {item.amount}
                      </h3>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT */}
            <div className="space-y-5">
              {/* ANALYTICS */}
              <div className="rounded-[28px] border border-[#eceff3] bg-white p-7">
                <div className="w-12 h-12 rounded-xl border border-[#eceff3] bg-[#fafafa] flex items-center justify-center mb-6">
                  <TrendingUp className="w-5 h-5 text-[#111111]" />
                </div>

                <h2 className="text-[28px] font-[700] tracking-[-1px] text-[#111111]">
                  Wallet Analytics
                </h2>

                <p className="text-[14px] text-gray-500 mt-3 leading-relaxed">
                  Your wallet performance increased by 12% this month.
                </p>

                {/* PROGRESS */}
                <div className="mt-7">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[13px] text-gray-500">
                      Monthly Growth
                    </span>

                    <span className="text-[13px] font-medium text-[#111111]">
                      82%
                    </span>
                  </div>

                  <div className="w-full h-2 rounded-full bg-[#f3f4f6] overflow-hidden">
                    <div className="h-full w-[82%] rounded-full bg-[#111111]" />
                  </div>
                </div>
              </div>

              {/* INCOME SUMMARY */}
              <div className="rounded-[28px] border border-[#eceff3] bg-white overflow-hidden">
                <div className="px-7 py-6 border-b border-[#f3f4f6]">
                  <h3 className="text-[24px] font-[700] tracking-[-1px] text-[#111111]">
                    Income Summary
                  </h3>

                  <p className="text-[13px] text-gray-500 mt-2">
                    This month overview
                  </p>
                </div>

                <div className="px-7">
                  {[
                    {
                      title: "Matching Income",
                      amount: "₹24,500",
                    },

                    {
                      title: "Royalty Bonus",
                      amount: "₹12,800",
                    },

                    {
                      title: "Referral Commission",
                      amount: "₹18,420",
                    },

                    {
                      title: "Shopping Cashback",
                      amount: "₹3,250",
                    },
                  ].map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between py-5 border-b border-[#f3f4f6] last:border-0"
                    >
                      <p className="text-[14px] font-medium text-[#111111]">
                        {item.title}
                      </p>

                      <h4 className="text-[15px] font-[700] text-green-600">
                        {item.amount}
                      </h4>
                    </div>
                  ))}
                </div>
              </div>

              {/* PAYMENT METHOD */}
              <div className="rounded-[28px] border border-[#eceff3] bg-white p-7">
                {/* TOP */}
                <div className="flex items-center justify-between mb-7">
                  <div>
                    <h3 className="text-[24px] font-[700] tracking-[-1px] text-[#111111]">
                      Payment Method
                    </h3>

                    <p className="text-[13px] text-gray-500 mt-2">
                      Linked account
                    </p>
                  </div>

                  <div className="w-11 h-11 rounded-xl border border-[#eceff3] bg-[#fafafa] flex items-center justify-center">
                    <CreditCard className="w-5 h-5 text-[#111111]" />
                  </div>
                </div>

                {/* CARD */}
                <div className="rounded-[22px] border border-[#eceff3] p-5">
                  <div className="flex items-center justify-between">
                    <Wallet className="w-7 h-7 text-[#111111]" />

                    <span className="text-[12px] font-medium text-gray-500">
                      PRIMARY
                    </span>
                  </div>

                  <h3 className="text-[24px] font-[700] tracking-[3px] text-[#111111] mt-8">
                    **** 4832
                  </h3>

                  <div className="flex items-center justify-between mt-7">
                    <div>
                      <p className="text-[11px] text-gray-400">VALID THRU</p>

                      <p className="text-[13px] font-medium text-[#111111] mt-1">
                        08/29
                      </p>
                    </div>

                    <ChevronRight className="w-5 h-5 text-gray-400" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
