"use client";

import React from "react";

import { DashboardSidebar } from "@/components/DashboardSidebar";

import {
  Wallet,
  ArrowDownLeft,
  ArrowUpRight,
  CreditCard,
  Plus,
  Download,
  ChevronRight,
} from "lucide-react";

import { Button } from "@/components/ui/button";

export default function WalletHubPage() {
  const transactions = [
    {
      title: "Referral Bonus",
      date: "Today, 10:42 AM",
      amount: "+₹2,400",
      type: "credit",
    },

    {
      title: "Wallet Withdrawal",
      date: "Yesterday, 05:12 PM",
      amount: "-₹1,200",
      type: "debit",
    },

    {
      title: "Level Income",
      date: "12 March, 09:15 AM",
      amount: "+₹5,800",
      type: "credit",
    },

    {
      title: "Royalty Bonus",
      date: "10 March, 11:30 AM",
      amount: "+₹3,200",
      type: "credit",
    },
  ];

  return (
    <div className="flex min-h-screen bg-white -ml-70">
      <DashboardSidebar role="client" />

      {/* MAIN */}
      <main className="flex-1 overflow-auto">
        <div className="max-w-[1550px] mx-auto px-7 py-7">
          {/* HEADER */}
          <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-6 mb-8">
            {/* LEFT */}
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#eceff3] bg-white px-4 py-2 mb-5">
                <div className="w-2 h-2 rounded-full bg-orange-500" />

                <span className="text-[13px] font-medium text-[#111111]">
                  Wallet Overview
                </span>
              </div>

              <h1 className="text-[42px] font-[700] tracking-[-1px] text-[#111111] leading-none">
                Wallet Hub
              </h1>

              <p className="text-[15px] text-gray-500 mt-4">
                Track balances, transactions and financial activities.
              </p>
            </div>

            {/* ACTIONS */}
            <div className="flex items-center gap-3">
              <Button className="group relative overflow-hidden h-11 px-6 rounded-2xl border border-[#eceff3] bg-white text-[#111111] hover:text-white text-sm font-medium transition-all duration-500">
                <span className="absolute inset-0 overflow-hidden rounded-2xl">
                  <span className="absolute bottom-0 left-0 w-full h-0 bg-orange-500 transition-all duration-500 ease-in-out group-hover:h-full" />
                </span>

                <span className="relative z-10">Withdraw</span>
              </Button>

              <Button className="group relative overflow-hidden h-11 px-6 rounded-2xl border border-[#eceff3] bg-white text-[#111111] hover:text-white text-sm font-medium transition-all duration-500">
                <span className="absolute inset-0 overflow-hidden rounded-2xl">
                  <span className="absolute bottom-0 left-0 w-full h-0 bg-orange-500 transition-all duration-500 ease-in-out group-hover:h-full" />
                </span>

                <span className="relative z-10">Add Funds</span>
              </Button>
            </div>
          </div>

          {/* TOP GRID */}
          <div className="grid grid-cols-1 xl:grid-cols-[1.4fr_1fr_1fr] gap-5 mb-6">
            {/* MAIN BALANCE */}
            <div className="rounded-[30px] border border-[#eceff3] bg-white p-8">
              {/* TOP */}
              <div className="flex items-start justify-between">
                <div className="w-14 h-14 rounded-2xl border border-[#eceff3] bg-[#fafafa] flex items-center justify-center">
                  <Wallet className="w-6 h-6 text-[#111111]" />
                </div>

                <div className="px-4 py-2 rounded-full border border-green-200 bg-green-50">
                  <span className="text-[12px] font-medium text-green-600">
                    Active
                  </span>
                </div>
              </div>

              {/* BALANCE */}
              <div className="mt-7">
                <p className="text-[14px] text-gray-500">Available Balance</p>

                <h2 className="text-[48px] font-[700] tracking-[-1px] text-[#111111] mt-3">
                  ₹24,850
                </h2>

                <div className="flex items-center gap-2 mt-4">
                  <span className="text-[13px] font-medium text-green-600">
                    +12.8%
                  </span>

                  <span className="text-[13px] text-gray-500">
                    compared to last month
                  </span>
                </div>
              </div>

              {/* BOTTOM */}
              <div className="flex items-center justify-between mt-8 pt-6 border-t border-[#f3f4f6]">
                <div>
                  <p className="text-[12px] text-gray-400">Last Updated</p>

                  <p className="text-[14px] font-medium text-[#111111] mt-1">
                    Just now
                  </p>
                </div>

                <div>
                  <p className="text-[12px] text-gray-400">Wallet Type</p>

                  <p className="text-[14px] font-medium text-[#111111] mt-1">
                    Primary
                  </p>
                </div>
              </div>
            </div>

            {/* TOTAL INCOME */}
            <div className="rounded-[26px] border border-[#eceff3] bg-white p-6">
              <div className="w-11 h-11 rounded-xl border border-[#eceff3] bg-[#fafafa] flex items-center justify-center">
                <ArrowDownLeft className="w-5 h-5 text-green-500" />
              </div>

              <div className="mt-7">
                <p className="text-[14px] text-gray-500">Total Income</p>

                <h3 className="text-[38px] font-[700] tracking-[-1px] text-[#111111] mt-3">
                  ₹1.24L
                </h3>

                <p className="text-[13px] text-gray-400 mt-3">
                  Lifetime generated earnings
                </p>
              </div>
            </div>

            {/* WITHDRAWN */}
            <div className="rounded-[26px] border border-[#eceff3] bg-white p-6">
              <div className="w-11 h-11 rounded-xl border border-[#eceff3] bg-[#fafafa] flex items-center justify-center">
                <ArrowUpRight className="w-5 h-5 text-orange-500" />
              </div>

              <div className="mt-7">
                <p className="text-[14px] text-gray-500">Withdrawn</p>

                <h3 className="text-[38px] font-[700] tracking-[-1px] text-[#111111] mt-3">
                  ₹38,200
                </h3>

                <p className="text-[13px] text-gray-400 mt-3">
                  Successfully transferred
                </p>
              </div>
            </div>
          </div>

          {/* MAIN GRID */}
          <div className="grid grid-cols-1 xl:grid-cols-[1.2fr_400px] gap-5">
            {/* LEFT */}
            <div className="space-y-5">
              {/* ANALYTICS */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {/* CARD */}
                {[
                  {
                    title: "Investment Funds",
                    amount: "₹8,40,000",
                    icon: <Wallet className="w-5 h-5 text-orange-500" />,
                    badge: "78% Used",
                  },

                  {
                    title: "Monthly Revenue",
                    amount: "₹2,48,000",
                    icon: <ArrowDownLeft className="w-5 h-5 text-green-500" />,
                    badge: "+18.4%",
                  },

                  {
                    title: "Operational Cost",
                    amount: "₹82,400",
                    icon: <CreditCard className="w-5 h-5 text-blue-500" />,
                    badge: "Stable",
                  },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="rounded-[26px] border border-[#eceff3] bg-white p-6"
                  >
                    <div className="w-11 h-11 rounded-xl border border-[#eceff3] bg-[#fafafa] flex items-center justify-center">
                      {item.icon}
                    </div>

                    <p className="text-[14px] text-gray-500 mt-7">
                      {item.title}
                    </p>

                    <h3 className="text-[30px] font-[700] tracking-[-1px] text-[#111111] mt-2">
                      {item.amount}
                    </h3>

                    <div className="mt-5">
                      <span className="text-[12px] font-medium text-orange-500">
                        {item.badge}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* TRANSACTIONS */}
              <div className="rounded-[30px] border border-[#eceff3] bg-white p-7">
                {/* HEADER */}
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <h2 className="text-[26px] font-[700] tracking-[-1px] text-[#111111]">
                      Recent Transactions
                    </h2>

                    <p className="text-[14px] text-gray-500 mt-2">
                      Wallet transaction history
                    </p>
                  </div>

                  <Button
                    variant="outline"
                    className="rounded-2xl border-[#eceff3] hover:border-orange-300 hover:text-orange-500"
                  >
                    View All
                  </Button>
                </div>

                {/* LIST */}
                <div className="space-y-4">
                  {transactions.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between rounded-[20px] border border-[#eceff3] hover:border-orange-200 transition-all duration-300 px-6 py-5"
                    >
                      {/* LEFT */}
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl border border-[#eceff3] bg-[#fafafa] flex items-center justify-center">
                          {item.type === "credit" ? (
                            <ArrowDownLeft className="w-5 h-5 text-green-500" />
                          ) : (
                            <ArrowUpRight className="w-5 h-5 text-orange-500" />
                          )}
                        </div>

                        <div>
                          <h3 className="text-[15px] font-[700] text-[#111111]">
                            {item.title}
                          </h3>

                          <p className="text-[13px] text-gray-500 mt-1">
                            {item.date}
                          </p>
                        </div>
                      </div>

                      {/* RIGHT */}
                      <div className="text-right">
                        <h3
                          className={`text-[17px] font-[700] ${
                            item.type === "credit"
                              ? "text-green-600"
                              : "text-orange-500"
                          }`}
                        >
                          {item.amount}
                        </h3>

                        <p className="text-[12px] text-gray-400 mt-1">
                          Successful
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* RIGHT */}
            <div className="space-y-5">
              {/* FUND ALLOCATION */}
              <div className="rounded-[30px] border border-[#eceff3] bg-white p-7">
                <h3 className="text-[24px] font-[700] tracking-[-1px] text-[#111111]">
                  Fund Allocation
                </h3>

                <p className="text-[13px] text-gray-500 mt-2">
                  Financial distribution overview
                </p>

                <div className="space-y-7 mt-8">
                  {[
                    {
                      title: "Business Growth",
                      value: "62%",
                      width: "62%",
                    },

                    {
                      title: "Withdrawals",
                      value: "24%",
                      width: "24%",
                    },

                    {
                      title: "Savings",
                      value: "14%",
                      width: "14%",
                    },
                  ].map((item, idx) => (
                    <div key={idx}>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-[13px] text-gray-500">
                          {item.title}
                        </span>

                        <span className="text-[13px] font-medium text-[#111111]">
                          {item.value}
                        </span>
                      </div>

                      <div className="w-full h-2 rounded-full bg-[#f3f4f6] overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[#111111]"
                          style={{
                            width: item.width,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* QUICK ACTIONS */}
              <div className="rounded-[30px] border border-[#eceff3] bg-white p-7">
                {/* TOP */}
                <div className="flex items-center justify-between mb-7">
                  <div>
                    <h3 className="text-[24px] font-[700] tracking-[-1px] text-[#111111]">
                      Quick Actions
                    </h3>

                    <p className="text-[13px] text-gray-500 mt-2">
                      Wallet operations
                    </p>
                  </div>

                  <div className="w-11 h-11 rounded-xl border border-[#eceff3] bg-[#fafafa] flex items-center justify-center">
                    <Wallet className="w-5 h-5 text-[#111111]" />
                  </div>
                </div>

                {/* BUTTONS */}
                <div className="space-y-4">
                  {[
                    {
                      title: "Add New Funds",
                      desc: "Deposit money securely",
                      icon: <Plus className="w-4 h-4 text-[#111111]" />,
                    },

                    {
                      title: "Withdraw Balance",
                      desc: "Transfer to bank account",
                      icon: (
                        <ArrowDownLeft className="w-4 h-4 text-[#111111]" />
                      ),
                    },

                    {
                      title: "Download Statement",
                      desc: "Export wallet history",
                      icon: <Download className="w-4 h-4 text-[#111111]" />,
                    },
                  ].map((item, idx) => (
                    <button
                      key={idx}
                      className="group w-full h-[56px] rounded-2xl border border-[#eceff3] bg-white hover:border-orange-300 transition-all duration-300 px-5"
                    >
                      <div className="flex items-center justify-between">
                        {/* LEFT */}
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-xl border border-[#eceff3] bg-[#fafafa] flex items-center justify-center">
                            {item.icon}
                          </div>

                          <div className="text-left">
                            <h4 className="text-[14px] font-[700] text-[#111111] leading-none">
                              {item.title}
                            </h4>

                            <p className="text-[11px] text-gray-500 mt-1">
                              {item.desc}
                            </p>
                          </div>
                        </div>

                        <ChevronRight className="w-4 h-4 text-gray-400 transition-all duration-300 group-hover:text-orange-500 group-hover:translate-x-1" />
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
