"use client";

import React from "react";

import {
  ArrowDownLeft,
  BadgeCheck,
  Calendar,
  Clock3,
  IndianRupee,
  Search,
  Wallet,
  XCircle,
  CheckCircle2,
  TrendingUp,
  ChevronRight,
  Layers3,
} from "lucide-react";

import { DashboardSidebar } from "@/components/DashboardSidebar";

export default function FundStatusPage() {
  const requests = [
    {
      amount: "₹5,000",
      date: "18 May 2026",
      txn: "UTR9852145",
      status: "Approved",
      color: "text-green-600",
      bg: "bg-green-50",
      border: "border-green-200",
    },

    {
      amount: "₹2,500",
      date: "17 May 2026",
      txn: "UTR4521458",
      status: "Pending",
      color: "text-yellow-600",
      bg: "bg-yellow-50",
      border: "border-yellow-200",
    },

    {
      amount: "₹10,000",
      date: "15 May 2026",
      txn: "UTR3658741",
      status: "Rejected",
      color: "text-red-500",
      bg: "bg-red-50",
      border: "border-red-200",
    },
  ];

  return (
    <div className="flex min-h-screen bg-[#fcfcfc] -ml-70">
      <DashboardSidebar role="client" />

      <main className="flex-1 overflow-auto">
        <div className="max-w-[1650px] mx-auto px-6 lg:px-8 py-7">
          {/* HERO */}
          <div className="rounded-[32px] border border-[#e5e7eb] mb-7 overflow-hidden">
            <div className="grid grid-cols-1 xl:grid-cols-[1.3fr_0.7fr]">
              {/* LEFT */}
              <div className="p-8 lg:p-10">
                {/* LABEL */}
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-black" />

                  <span className="text-[13px] font-medium text-gray-500">
                    Fund Monitoring
                  </span>
                </div>

                {/* HEADING */}
                <div className="mt-7">
                  <h1 className="text-[48px] lg:text-[56px] font-[700] tracking-[-2px] leading-[0.95] text-black">
                    Fund Request
                    <br />
                    Overview
                  </h1>

                  <p className="text-[15px] text-gray-500 mt-5 max-w-2xl leading-relaxed">
                    Monitor all submitted requests, approval status and payment
                    verification activities from one place.
                  </p>
                </div>

                {/* STATS */}
                <div className="flex flex-wrap gap-10 mt-10">
                  {[
                    {
                      title: "Total Requests",
                      value: "28",
                    },

                    {
                      title: "Approved",
                      value: "22",
                    },

                    {
                      title: "Pending",
                      value: "04",
                    },
                  ].map((item, idx) => (
                    <div key={idx}>
                      <p className="text-[13px] text-gray-500">{item.title}</p>

                      <h3 className="text-[36px] font-[700] tracking-[-1px] text-black mt-2">
                        {item.value}
                      </h3>
                    </div>
                  ))}
                </div>
              </div>

              {/* RIGHT */}
              <div className="border-t xl:border-t-0 xl:border-l border-[#f3f4f6] p-8 lg:p-10 flex flex-col justify-between">
                {/* TOP */}
                <div>
                  <div className="w-14 h-14 rounded-2xl border border-[#e5e7eb] flex items-center justify-center">
                    <IndianRupee className="w-6 h-6 text-black" />
                  </div>

                  <div className="mt-8">
                    <p className="text-[13px] text-gray-500">Approval Rate</p>

                    <h2 className="text-[58px] font-[700] tracking-[-2px] text-black mt-3 leading-none">
                      92%
                    </h2>
                  </div>

                  {/* PROGRESS */}
                  <div className="mt-8">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-[13px] text-gray-500">
                        Verification Success
                      </span>

                      <span className="text-[13px] font-medium text-black">
                        92%
                      </span>
                    </div>

                    <div className="w-full h-[6px] rounded-full bg-[#f3f4f6] overflow-hidden">
                      <div className="h-full w-[92%] rounded-full bg-black" />
                    </div>
                  </div>
                </div>

                {/* BOTTOM */}
                <div className="mt-10 pt-6 border-t border-[#f3f4f6]">
                  <div className="flex items-center gap-4">
                    <div className="w-11 h-11 rounded-2xl border border-[#e5e7eb] flex items-center justify-center">
                      <CheckCircle2 className="w-5 h-5 text-black" />
                    </div>

                    <div>
                      <p className="text-[12px] text-gray-500">System Status</p>

                      <h4 className="text-[15px] font-medium text-black mt-1">
                        Gateway Operational
                      </h4>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* SEARCH BAR */}
          <div className="rounded-[28px] border border-[#eceff3] bg-white p-5 mb-7">
            <div className="flex flex-col xl:flex-row xl:items-center gap-5">
              {/* SEARCH */}
              <div className="relative flex-1">
                <Search className="w-5 h-5 text-gray-400 absolute top-1/2 left-5 -translate-y-1/2" />

                <input
                  type="text"
                  placeholder="Search transaction, UTR or amount..."
                  className="w-full h-14 rounded-2xl border border-[#eceff3] bg-white pl-14 pr-5 text-black placeholder:text-gray-500 outline-none focus:border-black transition-all duration-300"
                />
              </div>

              {/* FILTERS */}
              <div className="flex flex-wrap gap-3">
                {["All", "Approved", "Pending", "Rejected"].map((item, idx) => (
                  <button
                    key={idx}
                    className={`h-12 px-5 rounded-2xl border text-sm font-medium transition-all duration-300 ${
                      item === "All"
                        ? "bg-black border-black text-white"
                        : "border-[#eceff3] bg-white text-black hover:border-black"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* REQUESTS */}
          <div className="space-y-5">
            {requests.map((item, idx) => (
              <div
                key={idx}
                className="rounded-[34px] border border-[#eceff3] bg-white overflow-hidden hover:border-black transition-all duration-300"
              >
                {/* TOP */}
                <div className="p-7">
                  <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-7">
                    {/* LEFT */}
                    <div className="flex items-start gap-5">
                      {/* ICON */}
                      <div className="w-16 h-16 rounded-[24px] border border-[#eceff3] bg-[#fafafa] flex items-center justify-center shrink-0">
                        <ArrowDownLeft className="w-7 h-7 text-black" />
                      </div>

                      {/* CONTENT */}
                      <div>
                        <div className="flex flex-wrap items-center gap-4">
                          <h2 className="text-[34px] font-[700] tracking-[-1px] text-black leading-none">
                            {item.amount}
                          </h2>

                          <div
                            className={`h-9 px-4 rounded-full border flex items-center gap-2 ${item.bg} ${item.border}`}
                          >
                            <div
                              className={`w-2 h-2 rounded-full ${
                                item.status === "Approved"
                                  ? "bg-green-500"
                                  : item.status === "Pending"
                                    ? "bg-yellow-500"
                                    : "bg-red-500"
                              }`}
                            />

                            <span
                              className={`text-[13px] font-medium ${item.color}`}
                            >
                              {item.status}
                            </span>
                          </div>
                        </div>

                        {/* META */}
                        <div className="flex flex-wrap items-center gap-5 mt-5">
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4 text-gray-400" />

                            <span className="text-[13px] text-gray-500">
                              {item.date}
                            </span>
                          </div>

                          <div className="flex items-center gap-2">
                            <Clock3 className="w-4 h-4 text-gray-400" />

                            <span className="text-[13px] text-gray-500">
                              {item.txn}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* ACTION */}
                    <button className="group h-12 px-6 rounded-2xl border border-[#eceff3] bg-white hover:border-black transition-all duration-300">
                      <div className="flex items-center gap-3">
                        <span className="text-[14px] font-medium text-black">
                          View Details
                        </span>

                        <ChevronRight className="w-4 h-4 text-gray-400 transition-all duration-300 group-hover:text-black group-hover:translate-x-1" />
                      </div>
                    </button>
                  </div>
                </div>

                {/* FOOTER */}
                <div className="px-7 py-5 border-t border-[#f3f4f6] bg-[#fafafa]">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    {[
                      {
                        title: "Payment Method",
                        value: "Bank Transfer",
                      },

                      {
                        title: "Verification",
                        value: "Completed",
                      },

                      {
                        title: "Processed By",
                        value: "Admin Team",
                      },
                    ].map((detail, index) => (
                      <div key={index}>
                        <p className="text-[12px] text-gray-500">
                          {detail.title}
                        </p>

                        <h4 className="text-[14px] font-medium text-black mt-2">
                          {detail.value}
                        </h4>
                      </div>
                    ))}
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
