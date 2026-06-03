"use client";

import React from "react";

import {
  ArrowUpRight,
  CalendarDays,
  CheckCircle2,
  IndianRupee,
  Search,
  TrendingUp,
  Users2,
} from "lucide-react";

import { DashboardSidebar } from "@/components/DashboardSidebar";
import { Button } from "@/components/ui/button";

export default function DirectIncomePage() {
  const directData = [
    {
      username: "LA100001",
      name: "Rahul Sharma",
      amount: "₹5,000",
      date: "15/05/2026",
      status: "Paid",
    },

    {
      username: "LA100002",
      name: "Kiran Kumar",
      amount: "₹3,500",
      date: "14/05/2026",
      status: "Paid",
    },

    {
      username: "LA100003",
      name: "Arjun Reddy",
      amount: "₹7,500",
      date: "12/05/2026",
      status: "Pending",
    },
  ];

  return (
    <div className="flex min-h-screen bg-[#f3f5f7] -ml-70">
      <DashboardSidebar role="client" />

      <main className="flex-1 overflow-auto">
        <div className="max-w-[1650px] mx-auto px-6 lg:px-8 py-8">
          {/* HERO */}
          <div className=" overflow-hidden mb-8">
            <div className="grid grid-cols-1 xl:grid-cols-[1fr_420px]">
              {/* LEFT */}
              <div className=" p-7 lg:p-9">
                {/* LABEL */}
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-orange-500" />

                  <span className="text-[12px] font-medium tracking-wide text-orange-500 uppercase">
                    Direct Referral Analytics
                  </span>
                </div>

                {/* TITLE */}
                <div className="mt-7">
                  <h1 className="text-[44px] md:text-[58px] font-[700] tracking-[-3px] leading-[0.95] text-[#111827]">
                    Direct Income
                  </h1>

                  <p className="text-[14px] text-gray-500 mt-5 max-w-2xl leading-relaxed">
                    View referral commissions, direct payouts and earning
                    activities from your business network.
                  </p>
                </div>

                {/* FILTER */}
                <div className="flex flex-wrap gap-3 mt-9">
                  {/* DATE */}
                  <div className="relative">
                    <input
                      type="date"
                      className="w-[185px] h-11 rounded-xl border border-[#dfe3e8] bg-white px-4 pr-11 text-[14px] text-black outline-none focus:border-black transition-all duration-300 appearance-none"
                    />

                    <CalendarDays className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  </div>

                  {/* DATE */}
                  <div className="relative">
                    <input
                      type="date"
                      className="w-[185px] h-11 rounded-xl border border-[#dfe3e8] bg-white px-4 pr-11 text-[14px] text-black outline-none focus:border-black transition-all duration-300 appearance-none"
                    />

                    <CalendarDays className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  </div>

                  {/* BUTTON */}
                  <Button className="group relative overflow-hidden h-11 px-5 rounded-xl border border-black bg-white text-[14px] font-medium text-black hover:text-white transition-all duration-500">
                    {/* FILL */}
                    <span className="absolute inset-0 z-0 overflow-hidden rounded-xl">
                      <span className="absolute left-[-130%] top-0 h-[260%] w-[220%] rotate-[25deg] bg-orange-500 transition-all duration-700 ease-out group-hover:left-[-20%]" />
                    </span>

                    <span className="relative z-10 flex items-center">
                      <Search className="w-4 h-4 mr-2" />
                      Search
                    </span>
                  </Button>
                </div>
              </div>

              {/* RIGHT */}
              <div className="p-7 lg:p-8">
                {/* TOP */}
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-[12px] uppercase tracking-wide text-gray-500">
                      Total Earnings
                    </p>

                    <h2 className="text-[58px] font-[700] tracking-[-3px] leading-none text-[#111827] mt-4">
                      ₹16K
                    </h2>
                  </div>

                  <div className="w-14 h-14 rounded-2xl border border-[#eceff3] bg-white flex items-center justify-center">
                    <IndianRupee className="w-6 h-6 text-black" />
                  </div>
                </div>

                {/* PROGRESS */}
                <div className="mt-10">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[12px] text-gray-500">
                      Monthly Performance
                    </span>

                    <span className="text-[12px] font-medium text-orange-500">
                      +24%
                    </span>
                  </div>

                  <div className="w-full h-[6px] rounded-full bg-[#e6ebf0] overflow-hidden">
                    <div className="w-[82%] h-full rounded-full bg-orange-500" />
                  </div>
                </div>

                {/* STATS */}
                <div className="space-y-5 mt-10">
                  {/* ITEM */}
                  <div className="flex items-center justify-between border-b border-[#e9edf2] pb-5">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl border border-[#e5e9ee] bg-white flex items-center justify-center">
                        <Users2 className="w-4 h-4 text-black" />
                      </div>

                      <div>
                        <p className="text-[12px] text-gray-500">
                          Total Referrals
                        </p>

                        <h4 className="text-[15px] font-medium text-black mt-1">
                          24 Members
                        </h4>
                      </div>
                    </div>

                    <h3 className="text-[24px] font-[700] tracking-[-1px] text-black">
                      24
                    </h3>
                  </div>

                  {/* ITEM */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl border border-[#e5e9ee] bg-white flex items-center justify-center">
                        <TrendingUp className="w-4 h-4 text-black" />
                      </div>

                      <div>
                        <p className="text-[12px] text-gray-500">
                          Successful Income
                        </p>

                        <h4 className="text-[15px] font-medium text-black mt-1">
                          Credited Successfully
                        </h4>
                      </div>
                    </div>

                    <h3 className="text-[24px] font-[700] tracking-[-1px] text-black">
                      ₹12K
                    </h3>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* TRANSACTION LIST */}
          <div className="space-y-5">
            {directData.map((item, index) => (
              <div
                key={index}
                className="group rounded-[34px] border border-[#e7eaee] bg-white overflow-hidden hover:border-black transition-all duration-300"
              >
                {/* TOP */}
                <div className="p-7">
                  <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-7">
                    {/* LEFT */}
                    <div className="flex items-center gap-5">
                      {/* USER */}
                      <div className="relative shrink-0">
                        <div className="w-16 h-16 rounded-[24px] bg-[#f4f6f8] border border-[#edf1f5] flex items-center justify-center">
                          <Users2 className="w-7 h-7 text-black" />
                        </div>

                        <div
                          className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full border-[3px] border-white ${
                            item.status === "Paid"
                              ? "bg-green-500"
                              : "bg-yellow-500"
                          }`}
                        />
                      </div>

                      {/* DETAILS */}
                      <div>
                        <div className="flex flex-wrap items-center gap-3">
                          <h2 className="text-[26px] font-[700] tracking-[-1px] text-black">
                            {item.name}
                          </h2>

                          <div
                            className={`px-4 py-2 rounded-full text-[12px] font-semibold ${
                              item.status === "Paid"
                                ? "bg-green-50 text-green-600"
                                : "bg-yellow-50 text-yellow-600"
                            }`}
                          >
                            {item.status}
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-8 mt-5">
                          <div>
                            <p className="text-[11px] text-gray-500 uppercase tracking-wide">
                              Referral ID
                            </p>

                            <h4 className="text-[14px] font-medium text-black mt-1">
                              {item.username}
                            </h4>
                          </div>

                          <div>
                            <p className="text-[11px] text-gray-500 uppercase tracking-wide">
                              Transaction Date
                            </p>

                            <h4 className="text-[14px] font-medium text-black mt-1">
                              {item.date}
                            </h4>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* RIGHT */}
                    <div className="xl:text-right">
                      <p className="text-[12px] text-gray-500 uppercase tracking-wide">
                        Commission Amount
                      </p>

                      <h3 className="text-[44px] leading-none font-[700] tracking-[-2px] text-[#111827] mt-3">
                        {item.amount}
                      </h3>

                      <div className="flex items-center gap-2 xl:justify-end mt-4">
                        <ArrowUpRight className="w-4 h-4 text-green-500" />

                        <span className="text-[12px] font-medium text-green-600">
                          Successfully Added
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* FOOTER */}
                <div className="px-7 py-5 border-t border-[#eef1f4] bg-[#fafafa]">
                  <div className="flex flex-wrap items-center justify-between gap-5">
                    {/* STATUS */}
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-2xl border border-[#eceff3] bg-white flex items-center justify-center">
                        <CheckCircle2 className="w-4 h-4 text-green-600" />
                      </div>

                      <div>
                        <p className="text-[11px] text-gray-500">
                          Payment Status
                        </p>

                        <h4 className="text-[14px] font-medium text-black mt-1">
                          Commission Credited
                        </h4>
                      </div>
                    </div>

                    {/* ACTION */}
                    <button className="group flex items-center gap-2 text-[13px] font-medium text-black hover:text-orange-500 transition-all duration-300">
                      View Transaction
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
