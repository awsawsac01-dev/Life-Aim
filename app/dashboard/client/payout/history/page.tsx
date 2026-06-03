"use client";

import React from "react";

import {
  ArrowUpRight,
  CheckCircle2,
  Clock3,
  IndianRupee,
  Search,
  Wallet,
  XCircle,
  Layers3,
} from "lucide-react";

import { DashboardSidebar } from "@/components/DashboardSidebar";

export default function PayoutHistoryPage() {
  const history = [
    {
      member: "LA147344",
      amount: "₹25,000",
      status: "Success",
      mode: "Bank Transfer",
      date: "15/05/2026",
      transaction: "TXN873434",
    },

    {
      member: "LA147785",
      amount: "₹18,000",
      status: "Pending",
      mode: "UPI",
      date: "12/05/2026",
      transaction: "TXN783434",
    },

    {
      member: "LA147999",
      amount: "₹42,000",
      status: "Failed",
      mode: "Bank Transfer",
      date: "10/05/2026",
      transaction: "TXN583214",
    },
  ];

  return (
    <div className="flex min-h-screen bg-white -ml-70">
      <DashboardSidebar role="client" />

      <main className="flex-1 overflow-auto">
        <div className="max-w-[1600px] mx-auto px-6 lg:px-8 py-7">
          {/* HEADER */}
          <div className="flex flex-col xl:flex-row xl:items-end xl:justify-between gap-6 mb-8">
            {/* LEFT */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-2 h-2 rounded-full bg-black" />

                <span className="text-[13px] font-medium text-gray-500">
                  Transaction Monitoring
                </span>
              </div>

              <h1 className="text-[38px] md:text-[46px] font-[700] tracking-[-2px] leading-none text-black">
                Payout History
              </h1>

              <p className="text-[14px] text-gray-500 mt-4 max-w-2xl leading-relaxed">
                Monitor all payout transactions, payment modes and transfer
                statuses.
              </p>
            </div>

            {/* SEARCH */}
            <div className="relative w-full xl:w-[340px]">
              <Search className="w-4 h-4 text-gray-400 absolute top-1/2 left-5 -translate-y-1/2" />

              <input
                type="text"
                placeholder="Search transaction..."
                className="w-full h-12 rounded-2xl border border-black bg-white pl-12 pr-4 text-black placeholder:text-gray-500 outline-none"
              />
            </div>
          </div>

          {/* STATS */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-7">
            {/* CARD */}
            <div className="rounded-[28px] border border-[#eceff3] p-6">
              <div className="flex items-center justify-between">
                <div className="w-11 h-11 rounded-2xl border border-[#eceff3] flex items-center justify-center">
                  <IndianRupee className="w-5 h-5 text-black" />
                </div>

                <ArrowUpRight className="w-4 h-4 text-gray-400" />
              </div>

              <div className="mt-6">
                <p className="text-[13px] text-gray-500">Total Payout</p>

                <h3 className="text-[32px] font-[700] tracking-[-1px] text-black mt-2">
                  ₹43K
                </h3>
              </div>
            </div>

            {/* CARD */}
            <div className="rounded-[28px] border border-[#eceff3] p-6">
              <div className="flex items-center justify-between">
                <div className="w-11 h-11 rounded-2xl border border-[#eceff3] flex items-center justify-center">
                  <CheckCircle2 className="w-5 h-5 text-green-600" />
                </div>

                <ArrowUpRight className="w-4 h-4 text-gray-400" />
              </div>

              <div className="mt-6">
                <p className="text-[13px] text-gray-500">
                  Successful Transfers
                </p>

                <h3 className="text-[32px] font-[700] tracking-[-1px] text-black mt-2">
                  12
                </h3>
              </div>
            </div>

            {/* CARD */}
            <div className="rounded-[28px] border border-[#eceff3] p-6">
              <div className="flex items-center justify-between">
                <div className="w-11 h-11 rounded-2xl border border-[#eceff3] flex items-center justify-center">
                  <Clock3 className="w-5 h-5 text-yellow-600" />
                </div>

                <ArrowUpRight className="w-4 h-4 text-gray-400" />
              </div>

              <div className="mt-6">
                <p className="text-[13px] text-gray-500">Pending Requests</p>

                <h3 className="text-[32px] font-[700] tracking-[-1px] text-black mt-2">
                  2
                </h3>
              </div>
            </div>
          </div>

          {/* LIST */}
          <div className="space-y-5">
            {history.map((item, index) => (
              <div
                key={index}
                className="rounded-[28px] border border-[#eceff3] overflow-hidden hover:border-black transition-all duration-300"
              >
                {/* TOP */}
                <div className="p-6">
                  <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-6">
                    {/* LEFT */}
                    <div className="flex items-start gap-5">
                      {/* ICON */}
                      <div className="w-14 h-14 rounded-2xl border border-[#eceff3] flex items-center justify-center shrink-0">
                        <Wallet className="w-6 h-6 text-black" />
                      </div>

                      {/* DETAILS */}
                      <div>
                        <div className="flex flex-wrap items-center gap-3">
                          <h2 className="text-[22px] font-[700] tracking-[-1px] text-black">
                            {item.member}
                          </h2>

                          {/* STATUS */}
                          <div
                            className={`h-8 px-3 rounded-full border flex items-center gap-2 ${
                              item.status === "Success"
                                ? "bg-green-50 border-green-200"
                                : item.status === "Pending"
                                  ? "bg-yellow-50 border-yellow-200"
                                  : "bg-red-50 border-red-200"
                            }`}
                          >
                            <div
                              className={`w-2 h-2 rounded-full ${
                                item.status === "Success"
                                  ? "bg-green-500"
                                  : item.status === "Pending"
                                    ? "bg-yellow-500"
                                    : "bg-red-500"
                              }`}
                            />

                            <span
                              className={`text-[12px] font-medium ${
                                item.status === "Success"
                                  ? "text-green-600"
                                  : item.status === "Pending"
                                    ? "text-yellow-600"
                                    : "text-red-500"
                              }`}
                            >
                              {item.status}
                            </span>
                          </div>
                        </div>

                        {/* META */}
                        <div className="flex flex-wrap items-center gap-5 mt-4">
                          <div>
                            <p className="text-[12px] text-gray-500">
                              Transaction ID
                            </p>

                            <h4 className="text-[14px] font-medium text-black mt-1">
                              {item.transaction}
                            </h4>
                          </div>

                          <div>
                            <p className="text-[12px] text-gray-500">
                              Payment Mode
                            </p>

                            <h4 className="text-[14px] font-medium text-black mt-1">
                              {item.mode}
                            </h4>
                          </div>

                          <div>
                            <p className="text-[12px] text-gray-500">Date</p>

                            <h4 className="text-[14px] font-medium text-black mt-1">
                              {item.date}
                            </h4>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* RIGHT */}
                    <div className="text-left xl:text-right">
                      <p className="text-[12px] text-gray-500">
                        Transfer Amount
                      </p>

                      <h3 className="text-[32px] font-[700] tracking-[-1px] text-black mt-2">
                        {item.amount}
                      </h3>

                      <div className="flex items-center gap-2 xl:justify-end mt-3">
                        {item.status === "Success" ? (
                          <>
                            <CheckCircle2 className="w-4 h-4 text-green-600" />

                            <span className="text-[12px] text-green-600 font-medium">
                              Transfer Successful
                            </span>
                          </>
                        ) : item.status === "Pending" ? (
                          <>
                            <Clock3 className="w-4 h-4 text-yellow-600" />

                            <span className="text-[12px] text-yellow-600 font-medium">
                              Awaiting Confirmation
                            </span>
                          </>
                        ) : (
                          <>
                            <XCircle className="w-4 h-4 text-red-500" />

                            <span className="text-[12px] text-red-500 font-medium">
                              Transaction Failed
                            </span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* FOOTER */}
                <div className="px-6 py-5 border-t border-[#f3f4f6] bg-[#fafafa]">
                  <div className="flex flex-wrap items-center justify-between gap-5">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-2xl border border-[#eceff3] flex items-center justify-center">
                        <Layers3 className="w-4 h-4 text-black" />
                      </div>

                      <div>
                        <p className="text-[12px] text-gray-500">
                          Transaction Type
                        </p>

                        <h4 className="text-[14px] font-medium text-black mt-1">
                          Member Payout
                        </h4>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-2xl border border-[#eceff3] flex items-center justify-center">
                        <Wallet className="w-4 h-4 text-black" />
                      </div>

                      <div>
                        <p className="text-[12px] text-gray-500">
                          Processing Channel
                        </p>

                        <h4 className="text-[14px] font-medium text-black mt-1">
                          Secure Banking Gateway
                        </h4>
                      </div>
                    </div>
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
