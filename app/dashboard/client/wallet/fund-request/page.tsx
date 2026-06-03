"use client";

import React, { useState } from "react";

import Lottie from "lottie-react";
import walletAnimation from "@/public/animations/wq.json";
import {
  ArrowUpRight,
  BadgeCheck,
  Building2,
  CreditCard,
  IndianRupee,
  Landmark,
  Upload,
  Wallet,
  CheckCircle2,
  FileText,
} from "lucide-react";

import { DashboardSidebar } from "@/components/DashboardSidebar";
import { Button } from "@/components/ui/button";

export default function FundRequestPage() {
  const [paymentMode, setPaymentMode] = useState("bank");

  return (
    <div className="flex min-h-screen bg-white -ml-70">
      <DashboardSidebar role="client" />

      <main className="flex-1 overflow-auto">
        <div className="max-w-[1600px] mx-auto px-6 lg:px-8 py-7">
          {/* HEADER */}
          <div className="flex flex-col 2xl:flex-row gap-7 mb-8">
            {/* LEFT SECTION */}
            <div className="flex-1 overflow-hidden relative ">
              {/* GLOW */}
              <div className="absolute top-[-80px] right-[-60px] w-[320px] h-[320px] opacity-40" />

              {/* CONTENT */}
              <div className="relative z-10 p-8 lg:p-10">
                {/* LABEL */}
                <div className="inline-flex items-center gap-2 rounded-full border border-[#e7ebf0] bg-[#fafafa] px-5 py-2">
                  <div className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />

                  <span className="text-[11px] uppercase tracking-[0.18em] font-semibold text-[#111827]">
                    Wallet Funding Center
                  </span>
                </div>

                {/* TITLE */}
                <div className="mt-8">
                  <h1 className="text-[52px] md:text-[72px] leading-[0.9] tracking-[-5px] font-[800] text-[#111827]">
                    Fund
                    <span className="text-orange-500">.</span>
                    <br />
                    Request
                  </h1>

                  <p className="text-[15px] text-gray-500 mt-6 max-w-2xl leading-relaxed">
                    Add funds securely using bank transfer, UPI or card payment
                    with fast verification and protected wallet processing.
                  </p>
                </div>

                {/* STATS */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-10">
                  {[
                    {
                      title: "Today Requests",
                      value: "08",
                    },

                    {
                      title: "Approved",
                      value: "06",
                    },

                    {
                      title: "Processing",
                      value: "02",
                    },
                  ].map((item, idx) => (
                    <div
                      key={idx}
                      className="rounded-[26px] border border-[#edf1f5] bg-[#fcfcfd] p-5"
                    >
                      <p className="text-[11px] uppercase tracking-[0.16em] text-gray-400">
                        {item.title}
                      </p>

                      <h3 className="text-[34px] leading-none font-[800] tracking-[-2px] text-[#111827] mt-4">
                        {item.value}
                      </h3>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* BALANCE CARD */}
            <div className="xl:min-w-[400px]  overflow-hidden">
              {/* TOP */}
              <div className="relative px-7 pt-7">
                {/* GLOW */}
                <div className="absolute top-[-20px] right-[-20px] w-56 h-56 " />

                {/* HEADER */}
                <div className="relative z-10 flex items-start justify-between gap-5">
                  {/* LEFT */}
                  <div className="flex-1">
                    <div className="inline-flex items-center gap-2 px-4 py-2">
                      <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />

                      <span className="text-[11px] uppercase tracking-[0.16em] font-semibold text-[#111827]">
                        Wallet Balance
                      </span>
                    </div>

                    {/* AMOUNT */}
                    <div className="flex items-end gap-2 mt-6">
                      <span className="text-[28px] font-[700] text-orange-500 mb-1">
                        ₹
                      </span>

                      <h2 className="text-[60px] leading-none font-[800] tracking-[-4px] text-[#111827]">
                        18,750
                      </h2>
                    </div>

                    {/* GROWTH */}
                    <div className="inline-flex items-center gap-2 mt-5 rounded-full border border-green-100 bg-green-50 px-4 py-2">
                      <ArrowUpRight className="w-4 h-4 text-green-600" />

                      <span className="text-[12px] font-semibold text-green-600">
                        +12.4% growth this month
                      </span>
                    </div>
                  </div>

                  {/* BADGE */}
                  <div className="shrink-0 rounded-full border border-[#e7ebf0] bg-white px-4 py-2 shadow-sm">
                    <span className="text-[12px] font-semibold text-[#111827]">
                      Premium
                    </span>
                  </div>
                </div>

                {/* LOTTIE */}
                <div className="relative z-10 flex items-center justify-center h-[260px] mt-2">
                  <Lottie
                    animationData={walletAnimation}
                    loop={true}
                    className="w-[300px] h-[300px]"
                  />
                </div>
              </div>

              {/* FOOTER */}
              <div className="border-t border-[#eef2f6] bg-[#fcfcfd] px-7 py-5">
                <div className="flex items-center justify-between gap-5">
                  {/* LEFT */}
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-[18px] border border-[#e7ebf0] bg-white flex items-center justify-center shadow-sm shrink-0">
                      <CheckCircle2 className="w-5 h-5 text-green-500" />
                    </div>

                    <div>
                      <p className="text-[10px] uppercase tracking-[0.16em] text-gray-400">
                        Wallet Status
                      </p>

                      <h4 className="text-[14px] font-semibold text-[#111827] mt-1">
                        Active & Secure
                      </h4>
                    </div>
                  </div>

                  {/* RIGHT */}
                  <div className="text-right shrink-0">
                    <p className="text-[10px] uppercase tracking-[0.16em] text-gray-400">
                      Security
                    </p>

                    <h4 className="text-[14px] font-semibold text-orange-500 mt-1">
                      Verified
                    </h4>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* MAIN */}
          <div className="grid grid-cols-1 xl:grid-cols-[1fr_370px] gap-6">
            {/* LEFT */}
            <div className="overflow-hidden ">
              {/* TOP */}
              <div className="px-8 py-7 ">
                <h2 className="text-[34px] font-[700] tracking-[-1px] text-[#111827]">
                  Add Wallet Funds
                </h2>

                <p className="text-[14px] text-gray-500 mt-2">
                  Submit your funding request securely.
                </p>
              </div>

              {/* CONTENT */}
              <div className="p-8">
                {/* AMOUNT */}
                <div className="mb-8">
                  <label className="block text-[14px] font-medium text-[#111827] mb-3">
                    Enter Amount
                  </label>

                  <div className="relative">
                    <IndianRupee className="w-5 h-5 text-orange-500 absolute top-1/2 left-5 -translate-y-1/2" />

                    <input
                      type="text"
                      placeholder="Enter amount"
                      className="w-full h-14 rounded-2xl border border-[#e8e8e8] bg-[#fafafa] pl-14 pr-5 text-[17px] font-[600] text-[#111827] placeholder:text-gray-400 outline-none transition-all duration-300 focus:border-orange-400 focus:bg-white focus:shadow-[0_0_0_5px_rgba(251,146,60,0.12)]"
                    />
                  </div>
                </div>

                {/* PAYMENT MODE */}
                <div className="mb-10">
                  <label className="block text-[14px] font-medium text-[#111827] mb-4">
                    Select Payment Mode
                  </label>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    {[
                      {
                        key: "bank",
                        label: "Bank Transfer",
                        icon: <Landmark className="w-5 h-5" />,
                      },

                      {
                        key: "upi",
                        label: "UPI Payment",
                        icon: <Wallet className="w-5 h-5" />,
                      },

                      {
                        key: "card",
                        label: "Card Payment",
                        icon: <CreditCard className="w-5 h-5" />,
                      },
                    ].map((mode) => (
                      <button
                        key={mode.key}
                        onClick={() => setPaymentMode(mode.key)}
                        className={`group relative overflow-hidden rounded-[26px] border bg-white p-6 transition-all duration-500 hover:-translate-y-1 ${
                          paymentMode === mode.key
                            ? "border-orange-400 shadow-[0_12px_35px_rgba(251,146,60,0.25)]"
                            : "border-[#ececec] hover:border-orange-300"
                        }`}
                      >
                        {/* ORANGE FILL */}
                        <span className="absolute inset-0 overflow-hidden rounded-[26px]">
                          <span
                            className={`absolute top-0 right-0 h-0 w-0 rounded-bl-[120px] bg-gradient-to-br from-orange-400 to-orange-500 transition-all duration-700 ease-out group-hover:h-[220%] group-hover:w-[220%] ${
                              paymentMode === mode.key
                                ? "h-[220%] w-[220%]"
                                : ""
                            }`}
                          />
                        </span>

                        {/* CONTENT */}
                        <div className="relative z-10 flex flex-col items-center text-center">
                          <div
                            className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-4 border transition-all duration-500 ${
                              paymentMode === mode.key
                                ? "border-white/30 bg-white/10 text-white"
                                : "border-[#ececec] bg-[#fafafa] text-[#111827] group-hover:border-white/20 group-hover:bg-white/10 group-hover:text-white"
                            }`}
                          >
                            {mode.icon}
                          </div>

                          <h3
                            className={`text-[15px] font-semibold transition-all duration-500 ${
                              paymentMode === mode.key
                                ? "text-white"
                                : "text-[#111827] group-hover:text-white"
                            }`}
                          >
                            {mode.label}
                          </h3>

                          <p
                            className={`text-[12px] mt-2 transition-all duration-500 ${
                              paymentMode === mode.key
                                ? "text-orange-100"
                                : "text-gray-500 group-hover:text-orange-50"
                            }`}
                          >
                            Fast & Secure
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* BANK DETAILS */}
                <div className="p-7 mb-10">
                  {/* HEADER */}
                  <div className="flex items-center gap-4 mb-7">
                    <div className="w-14 h-14 rounded-2xl border border-[#e5e7eb] flex items-center justify-center shrink-0">
                      <Building2 className="w-6 h-6 text-[#111827]" />
                    </div>

                    <div>
                      <h3 className="text-[26px] font-[700] tracking-[-1px] text-[#111827] leading-none">
                        Company Bank Details
                      </h3>

                      <p className="text-[13px] text-gray-500 mt-2">
                        Transfer funds to below account
                      </p>
                    </div>
                  </div>

                  {/* DETAILS */}
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
                    {[
                      {
                        title: "Bank Name",
                        value: "HDFC Bank",
                      },

                      {
                        title: "Account Holder",
                        value: "LifeAim Pvt Ltd",
                      },

                      {
                        title: "Account Number",
                        value: "458965214785",
                      },

                      {
                        title: "IFSC Code",
                        value: "HDFC0002541",
                      },
                    ].map((item, idx) => (
                      <div
                        key={idx}
                        className="rounded-2xl border border-[#ececec] bg-white px-5 py-4 transition-all duration-300 hover:border-[#d6d6d6]"
                      >
                        <p className="text-[12px] text-gray-500 mb-2 whitespace-nowrap">
                          {item.title}
                        </p>

                        <h4 className="text-[16px] font-[700] text-[#111827] truncate">
                          {item.value}
                        </h4>
                      </div>
                    ))}
                  </div>
                </div>

                {/* UPLOAD */}
                <div className="rounded-[30px] border border-dashed border-orange-200 bg-orange-50/40 p-8 text-center">
                  <div className="w-16 h-16 rounded-2xl bg-white border border-orange-200 mx-auto flex items-center justify-center mb-6 shadow-sm">
                    <Upload className="w-6 h-6 text-orange-500" />
                  </div>

                  <h3 className="text-[28px] font-[700] tracking-[-1px] text-[#111827]">
                    Upload Payment Proof
                  </h3>

                  <p className="text-[14px] text-gray-500 mt-3">
                    Upload transaction screenshot or receipt
                  </p>

                  {/* BUTTON */}
                  <Button className="group relative overflow-hidden mt-7 h-12 px-7 rounded-2xl border border-orange-300 bg-white text-[#111827] text-sm font-medium transition-all duration-500 hover:text-white">
                    <span className="absolute inset-0 overflow-hidden rounded-2xl">
                      <span className="absolute top-0 right-0 h-0 w-0 rounded-bl-[120px] bg-gradient-to-br from-orange-400 to-orange-500 transition-all duration-700 ease-out group-hover:h-[220%] group-hover:w-[220%]" />
                    </span>

                    <span className="relative z-10">Choose File</span>
                  </Button>
                </div>

                {/* TRANSACTION */}
                <div className="mt-8">
                  <label className="block text-[14px] font-medium text-[#111827] mb-3">
                    Transaction ID / UTR Number
                  </label>

                  <input
                    type="text"
                    placeholder="Enter transaction reference number"
                    className="w-full h-14 rounded-2xl border border-[#e8e8e8] bg-[#fafafa] px-5 text-[#111827] placeholder:text-gray-400 outline-none transition-all duration-300 focus:border-orange-400 focus:bg-white focus:shadow-[0_0_0_5px_rgba(251,146,60,0.12)]"
                  />
                </div>

                {/* BUTTONS */}
                <div className="flex flex-wrap gap-4 mt-10">
                  {/* SUBMIT */}
                  <Button className="group relative overflow-hidden h-12 px-8 rounded-2xl border border-orange-300 bg-white text-[#111827] text-sm font-medium transition-all duration-500 hover:text-white">
                    <span className="absolute inset-0 overflow-hidden rounded-2xl">
                      <span className="absolute top-0 right-0 h-0 w-0 rounded-bl-[120px] bg-gradient-to-br from-orange-400 to-orange-500 transition-all duration-700 ease-out group-hover:h-[220%] group-hover:w-[220%]" />
                    </span>

                    <span className="relative z-10">Submit Fund Request</span>
                  </Button>

                  {/* DRAFT */}
                  <Button
                    variant="outline"
                    className="group relative overflow-hidden h-12 px-8 rounded-2xl border border-[#ececec] bg-white text-[#111827] text-sm font-medium transition-all duration-500 hover:text-white"
                  >
                    <span className="absolute inset-0 overflow-hidden rounded-2xl">
                      <span className="absolute top-0 right-0 h-0 w-0 rounded-bl-[120px] bg-gradient-to-br from-orange-400 to-orange-500 transition-all duration-700 ease-out group-hover:h-[220%] group-hover:w-[220%]" />
                    </span>

                    <span className="relative z-10">Save Draft</span>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
