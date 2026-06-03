"use client";

import React from "react";
import { DashboardSidebar } from "@/components/DashboardSidebar";
import { Button } from "@/components/ui/button";
import {
  Wallet,
  ArrowUpRight,
  ArrowDownLeft,
  Clock3,
  CheckCircle2,
  CreditCard,
  Landmark,
  Download,
} from "lucide-react";

export default function PayoutCenterPage() {
  const payouts = [
    {
      title: "Bank Withdrawal",
      amount: "₹8,500",
      status: "Completed",
      date: "Today, 11:42 AM",
    },

    {
      title: "Royalty Bonus",
      amount: "₹4,200",
      status: "Pending",
      date: "Yesterday, 04:18 PM",
    },

    {
      title: "Referral Income",
      amount: "₹12,300",
      status: "Completed",
      date: "12 March, 10:24 AM",
    },

    {
      title: "Leadership Bonus",
      amount: "₹6,800",
      status: "Processing",
      date: "10 March, 08:52 AM",
    },
  ];

  return (
    <div className="flex min-h-screen bg-[#f4f6fb] -ml-70">
      <DashboardSidebar role="client" />

      {/* Main */}
      <main className="flex-1 overflow-auto bg-[#f6f7fb]">
        <div className="max-w-[1550px] mx-auto px-7 py-7">
          {/* Top */}
          <div className="flex flex-col 2xl:flex-row gap-6 mb-6">
            {/* LEFT HERO */}
            <div className="relative flex-1 overflow-hidden rounded-[40px] bg-[#111111] p-9">
              {/* Glow */}
              <div className="absolute top-0 right-0 w-[260px] h-[260px] bg-orange-500/20 blur-3xl rounded-full" />

              {/* Grid */}
              <div className="absolute inset-0 opacity-[0.04] bg-[linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] bg-[size:38px_38px]" />

              <div className="relative">
                {/* Badge */}
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/10 text-orange-300 text-[12px] font-semibold">
                  <Wallet className="w-4 h-4" />
                  Secure Payout System
                </div>

                {/* Heading */}
                <h1 className="text-[72px] leading-[0.9] font-semibold tracking-[-4px] text-white mt-8">
                  Payout
                  <br />
                  Center
                </h1>

                {/* Desc */}
                <p className="text-[16px] text-gray-400 leading-relaxed mt-7 max-w-2xl">
                  Withdraw earnings, manage banking activities and track
                  real-time payout processing from your financial dashboard.
                </p>

                {/* Balance */}
                <div className="flex items-end gap-5 mt-12">
                  <div>
                    <p className="text-[13px] text-gray-500">
                      Available Balance
                    </p>

                    <h2 className="text-[64px] font-semibold tracking-[-3px] text-white mt-2">
                      ₹38,420
                    </h2>
                  </div>

                  <div className="mb-3 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-[12px] font-semibold">
                    +18.4%
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-4 mt-10">
                  <button className="h-[54px] px-8 rounded-2xl bg-orange-500 hover:bg-orange-400 text-white text-sm font-medium transition-all duration-300 cursor-pointer">
                    Withdraw Now
                  </button>

                  <button className="h-[54px] px-8 rounded-2xl bg-white/5 border border-white/10 hover:border-orange-400 hover:text-orange-300 text-white text-sm font-medium transition-all duration-300 cursor-pointer backdrop-blur-xl">
                    Export Statement
                  </button>
                </div>
              </div>
            </div>

            {/* RIGHT ANALYTICS */}
            <div className="w-full 2xl:w-[420px] space-y-5">
              {/* Revenue */}
              <div className="rounded-[34px] bg-white border border-gray-200 p-7">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="w-14 h-14 rounded-2xl bg-[#eefbf3] flex items-center justify-center">
                      <ArrowDownLeft className="w-7 h-7 text-green-500" />
                    </div>

                    <p className="text-[14px] text-gray-500 mt-7">
                      Total Withdrawn
                    </p>

                    <h3 className="text-[46px] font-semibold tracking-[-2px] text-[#111111] mt-2">
                      ₹1.84L
                    </h3>
                  </div>

                  <div className="px-4 py-2 rounded-full bg-green-100 text-green-600 text-[12px] font-semibold">
                    Completed
                  </div>
                </div>
              </div>

              {/* Processing */}
              <div className="rounded-[34px] bg-white border border-gray-200 p-7">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="w-14 h-14 rounded-2xl bg-[#fff4ec] flex items-center justify-center">
                      <Clock3 className="w-7 h-7 text-orange-500" />
                    </div>

                    <p className="text-[14px] text-gray-500 mt-7">Processing</p>

                    <h3 className="text-[46px] font-semibold tracking-[-2px] text-[#111111] mt-2">
                      ₹14,800
                    </h3>
                  </div>

                  <div className="px-4 py-2 rounded-full bg-orange-100 text-orange-600 text-[12px] font-semibold">
                    Pending
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom */}
          <div className="grid grid-cols-1 2xl:grid-cols-[1fr_430px] gap-6">
            {/* LEFT SIDE */}
            <div className="rounded-[38px] bg-white border border-gray-200 overflow-hidden">
              {/* Header */}
              <div className="px-8 py-7 border-b border-gray-100 flex items-center justify-between">
                <div>
                  <h2 className="text-[30px] font-semibold tracking-[-1px] text-[#111111]">
                    Recent Payout Activity
                  </h2>

                  <p className="text-[14px] text-gray-500 mt-2">
                    Real-time payout tracking and history
                  </p>
                </div>

                <button className="h-11 px-5 rounded-2xl border border-gray-200 hover:border-orange-300 hover:text-orange-500 bg-white text-sm font-medium transition-all duration-300 cursor-pointer">
                  View All
                </button>
              </div>

              {/* Timeline */}
              <div className="p-7 space-y-5">
                {payouts.map((item, idx) => (
                  <div
                    key={idx}
                    className="group relative flex items-center justify-between rounded-[30px] bg-[#fafafa] hover:bg-white border border-gray-100 hover:border-gray-200 transition-all duration-300 px-6 py-5"
                  >
                    {/* Left */}
                    <div className="flex items-center gap-5">
                      <div
                        className={`w-14 h-14 rounded-2xl flex items-center justify-center ${
                          item.status === "Completed"
                            ? "bg-[#eefbf3]"
                            : item.status === "Pending"
                              ? "bg-[#fff4ec]"
                              : "bg-[#eef4ff]"
                        }`}
                      >
                        {item.status === "Completed" ? (
                          <CheckCircle2 className="w-6 h-6 text-green-500" />
                        ) : item.status === "Pending" ? (
                          <Clock3 className="w-6 h-6 text-orange-500" />
                        ) : (
                          <ArrowUpRight className="w-6 h-6 text-blue-500" />
                        )}
                      </div>

                      <div>
                        <h3 className="text-[17px] font-semibold text-[#111111]">
                          {item.title}
                        </h3>

                        <p className="text-[13px] text-gray-500 mt-1">
                          {item.date}
                        </p>
                      </div>
                    </div>

                    {/* Right */}
                    <div className="text-right">
                      <h3 className="text-[22px] font-semibold tracking-[-1px] text-[#111111]">
                        {item.amount}
                      </h3>

                      <p
                        className={`text-[12px] mt-2 font-semibold ${
                          item.status === "Completed"
                            ? "text-green-500"
                            : item.status === "Pending"
                              ? "text-orange-500"
                              : "text-blue-500"
                        }`}
                      >
                        {item.status}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT */}
            <div className="space-y-6">
              {/* Bank */}
              <div className="rounded-[38px] bg-[#111111] overflow-hidden relative p-7">
                {/* Glow */}
                <div className="absolute top-0 right-0 w-[180px] h-[180px] bg-blue-500/20 blur-3xl rounded-full" />

                <div className="relative">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center">
                      <Landmark className="w-7 h-7 text-blue-400" />
                    </div>

                    <div>
                      <h3 className="text-[22px] font-semibold text-white">
                        Linked Bank
                      </h3>

                      <p className="text-[13px] text-gray-400 mt-1">
                        Verified withdrawal account
                      </p>
                    </div>
                  </div>

                  {/* Card */}
                  <div className="mt-8 rounded-[30px] bg-white/5 border border-white/10 p-6 backdrop-blur-xl">
                    <p className="text-[12px] text-gray-500">ACCOUNT NUMBER</p>

                    <h3 className="text-[30px] font-semibold tracking-[-1px] text-white mt-3">
                      **** **** 4832
                    </h3>

                    <div className="flex items-center justify-between mt-6">
                      <p className="text-[14px] text-gray-400">
                        State Bank of India
                      </p>

                      <div className="px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-[11px] font-semibold">
                        Verified
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="rounded-[38px] bg-white border border-gray-200 p-7">
                <h3 className="text-[24px] font-semibold tracking-[-1px] text-[#111111]">
                  Quick Actions
                </h3>

                <p className="text-[14px] leading-relaxed text-gray-500 mt-2">
                  Manage payout operations instantly
                </p>

                <div className="space-y-4 mt-7">
                  {/* Withdraw */}
                  <button className="group w-full min-h-[58px] rounded-2xl bg-white hover:bg-[#fafafa] border border-gray-200 hover:border-orange-300 px-5 transition-all duration-300 cursor-pointer">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-11 h-11 rounded-xl bg-[#fff4ec] flex items-center justify-center shrink-0">
                          <ArrowUpRight className="w-5 h-5 text-orange-500" />
                        </div>

                        <div className="text-left">
                          <h4 className="text-[15px] font-semibold text-[#111111]">
                            Request Withdrawal
                          </h4>

                          <p className="text-[12px] text-gray-500 mt-1">
                            Transfer earnings securely
                          </p>
                        </div>
                      </div>

                      <ArrowUpRight className="w-4 h-4 text-gray-400 group-hover:text-orange-500 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </button>

                  {/* Add Bank */}
                  <button className="group w-full min-h-[58px] rounded-2xl border border-gray-200 hover:border-orange-300 bg-[#fafafa] hover:bg-white px-5 transition-all duration-300 cursor-pointer">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-11 h-11 rounded-xl bg-[#eef4ff] flex items-center justify-center shrink-0">
                          <Landmark className="w-5 h-5 text-blue-500" />
                        </div>

                        <div className="text-left">
                          <h4 className="text-[15px] font-semibold text-[#111111]">
                            Add New Bank
                          </h4>

                          <p className="text-[12px] text-gray-500 mt-1">
                            Link a withdrawal account
                          </p>
                        </div>
                      </div>

                      <ArrowUpRight className="w-4 h-4 text-gray-400 group-hover:text-orange-500 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </button>

                  {/* Download */}
                  <button className="group w-full min-h-[58px] rounded-2xl border border-gray-200 hover:border-orange-300 bg-[#fafafa] hover:bg-white px-5 transition-all duration-300 cursor-pointer">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-11 h-11 rounded-xl bg-[#eefbf3] flex items-center justify-center shrink-0">
                          <Download className="w-5 h-5 text-green-500" />
                        </div>

                        <div className="text-left">
                          <h4 className="text-[15px] font-semibold text-[#111111]">
                            Download Statement
                          </h4>

                          <p className="text-[12px] text-gray-500 mt-1">
                            Export payout history
                          </p>
                        </div>
                      </div>

                      <ArrowUpRight className="w-4 h-4 text-gray-400 group-hover:text-orange-500 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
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
