"use client";

import { useState } from "react";
import { DashboardSidebar } from "@/components/DashboardSidebar";

export default function Page() {
  const [action, setAction] = useState("credit");

  const transactions = [
    {
      member: "LA183474",
      type: "Credit",
      amount: "₹25,000",
      remarks: "Reward Bonus Added",
      date: "20 May 2026",
      status: "Success",
    },
    {
      member: "LA147344",
      type: "Debit",
      amount: "₹8,500",
      remarks: "Wallet Adjustment",
      date: "21 May 2026",
      status: "Processed",
    },
    {
      member: "LA867797",
      type: "Credit",
      amount: "₹42,000",
      remarks: "Income Settlement",
      date: "22 May 2026",
      status: "Completed",
    },
  ];

  return (
    <div className="flex min-h-screen bg-[#f4f5f7]">
      <DashboardSidebar role="owner" />

      <div className="flex-1 overflow-hidden">
        <div className="p-4 md:p-6">
          {/* TOP */}
          <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-5 mb-6">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-black/10 bg-white text-xs font-medium text-gray-600 mb-4">
                ● Wallet Operations Management
              </div>

              <h1 className="text-3xl md:text-4xl font-bold text-[#111827]">
                Fund Wallet Master
              </h1>

              <p className="text-sm text-gray-500 mt-3">
                Manage MLM wallet credit, debit and member fund operations
              </p>
            </div>

            <button className="h-11 px-5 rounded-xl bg-black text-white text-sm font-medium hover:opacity-90 transition-all w-fit">
              Wallet Dashboard
            </button>
          </div>

          {/* MAIN SECTION */}
          <div className="grid grid-cols-1 2xl:grid-cols-[420px_1fr] gap-6 mb-6">
            {/* LEFT PANEL */}
            <div className="rounded-3xl border-2 border-dashed border-black bg-transparent p-6 flex flex-col justify-between">
              <div>
                <p className="text-sm text-black/60">MLM Wallet Controls</p>

                <h2 className="text-3xl font-bold text-black mt-5 leading-tight">
                  Fund
                  <br />
                  Wallet
                </h2>

                <p className="text-sm text-gray-500 mt-5 leading-7">
                  Credit or debit MLM member wallets securely using fund
                  management controls.
                </p>
              </div>

              <div className="mt-8 relative w-fit px-4 py-2 rounded-xl border border-orange-400/40 bg-gradient-to-r from-orange-500 to-orange-400 text-xs font-semibold text-white shadow-[0_0_20px_rgba(255,140,0,0.45)] overflow-hidden">
                <div className="absolute top-1 left-2 text-[8px] animate-pulse">
                  ✦
                </div>

                <div className="absolute bottom-1 right-2 text-[7px] animate-pulse">
                  ✧
                </div>

                <span className="relative z-10">Secure Wallet Operations</span>
              </div>
            </div>

            {/* FORM */}
            <div className="bg-white border border-black/5 rounded-3xl p-5 shadow-sm">
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
                {/* ACTION */}
                <div>
                  <label className="text-sm font-semibold text-[#111827] block mb-3">
                    Action Type
                  </label>

                  <div className="flex gap-3">
                    <button
                      onClick={() => setAction("credit")}
                      className={`h-11 px-6 rounded-xl text-sm font-medium transition-all ${
                        action === "credit"
                          ? "bg-black text-white"
                          : "border border-black/10 bg-white text-black"
                      }`}
                    >
                      Credit
                    </button>

                    <button
                      onClick={() => setAction("debit")}
                      className={`h-11 px-6 rounded-xl text-sm font-medium transition-all ${
                        action === "debit"
                          ? "bg-black text-white"
                          : "border border-black/10 bg-white text-black"
                      }`}
                    >
                      Debit
                    </button>
                  </div>
                </div>

                {/* MEMBER */}
                <div>
                  <label className="text-sm font-semibold text-[#111827] block mb-3">
                    Member ID
                  </label>

                  <input
                    placeholder="Enter member ID"
                    className="w-full h-11 rounded-xl border border-black/10 bg-white px-4 text-sm text-black placeholder:text-gray-500 outline-none focus:border-black"
                  />
                </div>

                {/* AMOUNT */}
                <div>
                  <label className="text-sm font-semibold text-[#111827] block mb-3">
                    Wallet Amount
                  </label>

                  <input
                    placeholder="Enter amount"
                    className="w-full h-11 rounded-xl border border-black/10 bg-white px-4 text-sm text-black placeholder:text-gray-500 outline-none focus:border-black"
                  />
                </div>

                {/* REMARKS */}
                <div>
                  <label className="text-sm font-semibold text-[#111827] block mb-3">
                    Remarks
                  </label>

                  <input
                    placeholder="Enter remarks"
                    className="w-full h-11 rounded-xl border border-black/10 bg-white px-4 text-sm text-black placeholder:text-gray-500 outline-none focus:border-black"
                  />
                </div>
              </div>

              <button className="mt-5 h-11 px-6 rounded-xl bg-black text-white text-sm font-medium hover:opacity-90 transition-all">
                Submit Transaction
              </button>
            </div>
          </div>

          {/* STATS */}
          <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-4 gap-5 mb-6">
            {/* CARD */}
            <div className="bg-white border border-black/5 rounded-2xl p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Wallet Credits</p>

                  <h2 className="text-3xl font-bold text-[#111827] mt-2">
                    ₹8.2L
                  </h2>
                </div>

                <div className="w-12 h-12 rounded-xl border-2 border-dashed border-black text-black flex items-center justify-center text-lg">
                  ↑
                </div>
              </div>

              <div className="mt-5 relative w-fit px-4 py-2 rounded-xl border border-orange-400/40 bg-gradient-to-r from-orange-500 to-orange-400 text-xs font-semibold text-white shadow-[0_0_20px_rgba(255,140,0,0.45)] overflow-hidden">
                <div className="absolute top-1 left-2 text-[8px] animate-pulse">
                  ✦
                </div>
                <div className="absolute bottom-1 right-2 text-[7px] animate-pulse">
                  ✧
                </div>
                <span className="relative z-10">Added This Month</span>
              </div>
            </div>

            {/* CARD */}
            <div className="bg-white border border-black/5 rounded-2xl p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Wallet Debits</p>

                  <h2 className="text-3xl font-bold text-[#111827] mt-2">
                    ₹2.7L
                  </h2>
                </div>

                <div className="w-12 h-12 rounded-xl border-2 border-dashed border-black text-black  flex items-center justify-center text-lg">
                  ↓
                </div>
              </div>

              <div className="mt-5 relative w-fit px-4 py-2 rounded-xl border border-orange-400/40 bg-gradient-to-r from-orange-500 to-orange-400 text-xs font-semibold text-white shadow-[0_0_20px_rgba(255,140,0,0.45)] overflow-hidden">
                <div className="absolute top-1 left-2 text-[8px] animate-pulse">
                  ✦
                </div>
                <div className="absolute bottom-1 right-2 text-[7px] animate-pulse">
                  ✧
                </div>
                <span className="relative z-10">Deducted Amount</span>
              </div>
            </div>

            {/* CARD */}
            <div className="bg-white border border-black/5 rounded-2xl p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Operations</p>

                  <h2 className="text-3xl font-bold text-[#111827] mt-2">
                    1,284
                  </h2>
                </div>

                <div className="w-12 h-12 rounded-xl border-2 border-dashed border-black text-black  flex items-center justify-center text-lg">
                  ₹
                </div>
              </div>

              <div className="mt-5 relative w-fit px-4 py-2 rounded-xl border border-orange-400/40 bg-gradient-to-r from-orange-500 to-orange-400 text-xs font-semibold text-white shadow-[0_0_20px_rgba(255,140,0,0.45)] overflow-hidden">
                <div className="absolute top-1 left-2 text-[8px] animate-pulse">
                  ✦
                </div>
                <div className="absolute bottom-1 right-2 text-[7px] animate-pulse">
                  ✧
                </div>
                <span className="relative z-10">Successful Transfers</span>
              </div>
            </div>

            {/* CARD */}
            <div className="rounded-2xl border-2 border-dashed border-black bg-transparent p-5 flex flex-col justify-between">
              <div>
                <p className="text-sm text-black/60">Wallet Analytics</p>

                <h2 className="text-2xl font-bold text-black mt-4 leading-tight">
                  Fund
                  <br />
                  Control
                </h2>
              </div>

              <button className="mt-6 h-10 px-5 rounded-xl bg-black text-white text-sm font-medium hover:opacity-90 transition-all w-fit">
                Overview
              </button>
            </div>
          </div>

          {/* TRANSACTIONS */}
          <div className="space-y-5">
            {transactions.map((item, index) => (
              <div
                key={index}
                className="bg-white border border-black/5 rounded-3xl p-5 shadow-sm"
              >
                <div className="flex flex-col 2xl:flex-row gap-6">
                  {/* LEFT */}
                  <div className="flex items-start gap-4 min-w-[280px]">
                    <div className="w-12 h-12 rounded-xl border-2 border-dashed border-black text-black  flex items-center justify-center text-sm font-semibold shrink-0">
                      {index + 1}
                    </div>

                    <div>
                      <div className="flex items-center gap-3 flex-wrap">
                        <h3 className="text-xl font-semibold text-[#111827]">
                          {item.member}
                        </h3>

                        <div className="relative w-fit px-4 py-2 rounded-xl border border-orange-400/40 bg-gradient-to-r from-orange-500 to-orange-400 text-xs font-semibold text-white shadow-[0_0_20px_rgba(255,140,0,0.45)] overflow-hidden">
                          <div className="absolute top-1 left-2 text-[8px] animate-pulse">
                            ✦
                          </div>

                          <div className="absolute bottom-1 right-2 text-[7px] animate-pulse">
                            ✧
                          </div>

                          <span className="relative z-10">{item.type}</span>
                        </div>
                      </div>

                      <p className="text-sm text-gray-500 mt-2">
                        {item.remarks}
                      </p>

                      <h2 className="text-3xl font-bold text-[#111827] mt-4">
                        {item.amount}
                      </h2>
                    </div>
                  </div>

                  {/* DETAILS */}
                  <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="rounded-2xl border border-black/5 bg-[#fafafa] p-4">
                      <p className="text-xs uppercase text-gray-400 font-semibold">
                        Transaction Date
                      </p>

                      <h3 className="text-sm font-semibold text-[#111827] mt-3">
                        {item.date}
                      </h3>
                    </div>

                    <div className="rounded-2xl border border-black/5 bg-[#fafafa] p-4">
                      <p className="text-xs uppercase text-gray-400 font-semibold">
                        Wallet Action
                      </p>

                      <h3 className="text-sm font-semibold text-[#111827] mt-3">
                        {item.type} Transfer
                      </h3>
                    </div>

                    <div className="rounded-2xl border border-black/5 bg-[#fafafa] p-4">
                      <p className="text-xs uppercase text-gray-400 font-semibold">
                        Status
                      </p>

                      <h3 className="text-sm font-semibold text-[#111827] mt-3">
                        {item.status}
                      </h3>
                    </div>
                  </div>

                  {/* BUTTONS */}
                  <div className="flex flex-row 2xl:flex-col gap-3">
                    <button className="h-11 px-5 rounded-xl bg-black text-white text-sm font-medium hover:opacity-90 transition-all">
                      View
                    </button>

                    <button className="h-11 px-5 rounded-xl border border-black/10 bg-white text-black text-sm font-medium hover:bg-black hover:text-white transition-all">
                      Details
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
