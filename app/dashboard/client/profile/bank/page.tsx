"use client";

import React, { useState } from "react";

import {
  CheckCircle2,
  Upload,
  ChevronRight,
  BadgeCheck,
  FileText,
  ShieldCheck,
} from "lucide-react";

import { DashboardSidebar } from "@/components/DashboardSidebar";

import { Button } from "@/components/ui/button";

export default function BankDetailsPage() {
  const [accountType, setAccountType] = useState("savings");

  return (
    <div className="flex min-h-screen bg-[#fcfcfc] -ml-70">
      <DashboardSidebar role="client" />

      <main className="flex-1 overflow-auto">
        <div className="max-w-[1600px] mx-auto px-7 py-7">
          {/* HEADER */}
          <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-7 mb-10">
            {/* LEFT */}
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#eceff3] bg-white px-4 py-2 mb-5">
                <div className="w-2 h-2 rounded-full bg-orange-500" />

                <span className="text-sm font-medium text-[#111827]">
                  Banking & Withdrawals
                </span>
              </div>

              <h1 className="text-[52px] font-[800] tracking-[-2px] text-[#111827] leading-[1]">
                Bank Details
              </h1>

              <p className="text-[15px] text-gray-500 mt-5 max-w-2xl leading-relaxed">
                Add and manage your banking details securely for smooth payouts
                and settlements.
              </p>
            </div>

            {/* STATUS */}
            <div className="min-w-[360px] rounded-[28px] border border-[#eceff3] bg-white p-7">
              {/* TOP */}
              <div className="flex items-center justify-between">
                {/* LEFT */}
                <div>
                  <p className="text-[13px] font-medium text-gray-400">
                    Verification Status
                  </p>

                  <div className="flex items-center gap-3 mt-3">
                    <h3 className="text-[32px] font-[700] tracking-[-1px] text-[#111827]">
                      Verified
                    </h3>

                    <div className="h-8 px-3 rounded-full border border-green-200 bg-green-50 flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-green-500" />

                      <span className="text-[12px] font-semibold text-green-600">
                        Active
                      </span>
                    </div>
                  </div>
                </div>

                {/* ICON */}
                <div className="w-14 h-14 rounded-2xl border border-[#eceff3] flex items-center justify-center">
                  <BadgeCheck className="w-6 h-6 text-[#111827]" />
                </div>
              </div>

              {/* PROGRESS */}
              <div className="mt-8 pt-6 border-t border-[#f3f4f6]">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[13px] font-medium text-gray-500">
                    Security Completion
                  </span>

                  <span className="text-[13px] font-semibold text-[#111827]">
                    92%
                  </span>
                </div>

                {/* BAR */}
                <div className="relative w-full h-2 rounded-full bg-[#f3f4f6] overflow-hidden">
                  <div className="absolute left-0 top-0 h-full w-[92%] rounded-full bg-[#111827]" />
                </div>

                {/* BOTTOM */}
                <div className="flex items-center justify-between mt-5">
                  <div>
                    <p className="text-[12px] text-gray-400">Last Updated</p>

                    <h4 className="text-[14px] font-semibold text-[#111827] mt-1">
                      Today, 09:24 AM
                    </h4>
                  </div>

                  <div className="text-right">
                    <p className="text-[12px] text-gray-400">Encryption</p>

                    <h4 className="text-[14px] font-semibold text-[#111827] mt-1">
                      256-bit SSL
                    </h4>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* GRID */}
          <div className="grid grid-cols-1 xl:grid-cols-[1fr_360px] gap-7">
            {/* LEFT */}
            <div className=" overflow-hidden">
              {/* TOP */}
              <div className="px-8 py-8 border-b border-[#f3f4f6]">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                  <div>
                    <p className="text-sm font-medium text-orange-500 mb-3">
                      Account Information
                    </p>

                    <h2 className="text-[36px] font-[800] tracking-[-1px] text-[#111827]">
                      Banking Details
                    </h2>
                  </div>

                  {/* ACCOUNT TYPE */}
                  <div className="flex gap-3">
                    {[
                      {
                        key: "savings",
                        label: "Savings",
                      },

                      {
                        key: "current",
                        label: "Current",
                      },
                    ].map((type) => (
                      <button
                        key={type.key}
                        onClick={() => setAccountType(type.key)}
                        className={`group relative overflow-hidden h-12 px-7 rounded-2xl border text-sm font-semibold transition-all duration-500 ${
                          accountType === type.key
                            ? "border-orange-500 text-white"
                            : "border-[#eceff3] bg-white text-[#111827]"
                        }`}
                      >
                        {/* WATER */}
                        <span
                          className={`absolute inset-0 overflow-hidden rounded-2xl ${
                            accountType === type.key ? "bg-orange-500" : ""
                          }`}
                        >
                          {accountType !== type.key && (
                            <>
                              <span className="absolute bottom-0 left-0 w-full h-0 bg-orange-500 transition-all duration-500 ease-in-out group-hover:h-full" />

                              <span className="absolute -top-6 left-0 w-[200%] h-12 bg-white/20 rounded-[45%] animate-[wave_6s_linear_infinite]" />
                            </>
                          )}
                        </span>

                        <span className="relative z-10">{type.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* FORM */}
              <div className="p-8">
                {/* INPUTS */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {[
                    {
                      label: "Account Holder Name",
                      placeholder: "Enter account holder name",
                    },

                    {
                      label: "Bank Name",
                      placeholder: "Enter bank name",
                    },

                    {
                      label: "Account Number",
                      placeholder: "Enter account number",
                    },

                    {
                      label: "Confirm Account Number",
                      placeholder: "Re-enter account number",
                    },

                    {
                      label: "IFSC Code",
                      placeholder: "Enter IFSC code",
                    },

                    {
                      label: "Branch Name",
                      placeholder: "Enter branch name",
                    },
                  ].map((field, idx) => (
                    <div key={idx}>
                      <label className="block text-[14px] font-semibold text-[#111827] mb-3">
                        {field.label}
                      </label>

                      <input
                        type="text"
                        placeholder={field.placeholder}
                        className="w-full h-14 rounded-2xl border border-[#e5e7eb] bg-white px-5 text-[15px] font-medium text-black placeholder:text-gray-400 outline-none transition-all duration-300 focus:border-orange-400 focus:ring-4 focus:ring-orange-100"
                      />
                    </div>
                  ))}
                </div>

                {/* UPI */}
                <div className="mt-7">
                  <label className="block text-[14px] font-semibold text-[#111827] mb-3">
                    UPI ID (Optional)
                  </label>

                  <input
                    type="text"
                    placeholder="Enter UPI ID"
                    className="w-full h-14 rounded-2xl border border-[#e5e7eb] bg-white px-5 text-[15px] font-medium text-black placeholder:text-gray-400 outline-none transition-all duration-300 focus:border-orange-400 focus:ring-4 focus:ring-orange-100"
                  />
                </div>

                {/* DOCUMENTS */}
                <div className="mt-14">
                  <div className="mb-8">
                    <h3 className="text-[32px] font-[800] tracking-[-1px] text-[#111827]">
                      Verification Documents
                    </h3>

                    <p className="text-[15px] text-gray-500 mt-2">
                      Upload all required banking documents clearly.
                    </p>
                  </div>

                  {/* UPLOADS */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
                    {[
                      {
                        title: "Upload Passbook",
                        desc: "Upload the first page of your passbook.",
                      },

                      {
                        title: "Cancelled Cheque",
                        desc: "Upload a clear cancelled cheque image.",
                      },
                    ].map((item, idx) => (
                      <div
                        key={idx}
                        className="rounded-[30px] border border-dashed border-[#d9dee7] bg-white p-8 hover:border-orange-300 transition-all duration-300"
                      >
                        <div className="w-16 h-16 rounded-[24px] bg-[#fafafa] flex items-center justify-center mb-7">
                          <Upload className="w-7 h-7 text-orange-500" />
                        </div>

                        <h3 className="text-[26px] font-[800] tracking-[-1px] text-[#111827]">
                          {item.title}
                        </h3>

                        <p className="text-[14px] text-gray-500 mt-3 leading-relaxed">
                          {item.desc}
                        </p>

                        {/* BUTTON */}
                        <Button className="group relative overflow-hidden mt-8 h-12 px-7 rounded-2xl border border-orange-200 bg-white text-black text-sm font-semibold transition-all duration-500 hover:text-white">
                          <span className="absolute inset-0 overflow-hidden rounded-2xl">
                            <span className="absolute bottom-0 left-0 w-full h-0 bg-orange-500 transition-all duration-500 ease-in-out group-hover:h-full" />

                            <span className="absolute -top-6 left-0 w-[200%] h-12 bg-white/20 rounded-[45%] animate-[wave_6s_linear_infinite]" />
                          </span>

                          <span className="relative z-10">Choose File</span>
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* ACTIONS */}
                <div className="flex flex-wrap items-center gap-4 mt-14 pt-8 border-t border-[#f3f4f6]">
                  {/* SAVE */}
                  <Button className="group relative overflow-hidden h-13 px-8 rounded-2xl border border-orange-200 bg-white text-black text-sm font-semibold transition-all duration-500 hover:text-white">
                    <span className="absolute inset-0 overflow-hidden rounded-2xl">
                      <span className="absolute bottom-0 left-0 w-full h-0 bg-orange-500 transition-all duration-500 ease-in-out group-hover:h-full" />

                      <span className="absolute -top-6 left-0 w-[200%] h-12 bg-white/20 rounded-[45%] animate-[wave_6s_linear_infinite]" />
                    </span>

                    <span className="relative z-10 flex items-center gap-2">
                      Save Bank Details
                      <ChevronRight className="w-4 h-4 transition-all duration-300 group-hover:translate-x-1" />
                    </span>
                  </Button>

                  {/* DRAFT */}
                  <Button
                    variant="outline"
                    className="group relative overflow-hidden h-13 px-8 rounded-2xl border border-[#eceff3] bg-white text-black text-sm font-semibold transition-all duration-500 hover:text-white"
                  >
                    <span className="absolute inset-0 overflow-hidden rounded-2xl">
                      <span className="absolute bottom-0 left-0 w-full h-0 bg-orange-500 transition-all duration-500 ease-in-out group-hover:h-full" />

                      <span className="absolute -top-6 left-0 w-[200%] h-12 bg-white/20 rounded-[45%] animate-[wave_6s_linear_infinite]" />
                    </span>

                    <span className="relative z-10">Save Draft</span>
                  </Button>
                </div>
              </div>
            </div>

            {/* RIGHT */}
            <div className="space-y-5">
              {/* SECURITY */}

              {/* VERIFICATION */}
              <div className="border border-[#eceff3] rounded-[28px] bg-white overflow-hidden">
                {/* HEADER */}
                <div className="px-7 py-6 border-b border-[#f3f4f6]">
                  <h3 className="text-[24px] font-[700] tracking-[-0.5px] text-[#111827]">
                    Verification Status
                  </h3>
                </div>

                {/* LIST */}
                <div className="px-7">
                  {[
                    {
                      title: "Bank Details Added",
                      status: "Completed",
                      color: "text-green-600",
                    },

                    {
                      title: "Cheque Verification",
                      status: "Pending",
                      color: "text-yellow-600",
                    },

                    {
                      title: "Manual Review",
                      status: "In Review",
                      color: "text-orange-500",
                    },
                  ].map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between py-5 border-b border-[#f3f4f6] last:border-0"
                    >
                      {/* LEFT */}
                      <div className="flex items-center gap-3">
                        <CheckCircle2 className="w-4 h-4 text-[#111827]" />

                        <p className="text-[14px] font-medium text-[#111827]">
                          {item.title}
                        </p>
                      </div>

                      {/* STATUS */}
                      <span
                        className={`text-[13px] font-semibold ${item.color}`}
                      >
                        {item.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* GUIDELINES */}
              <div className="border border-[#eceff3] rounded-[28px] overflow-hidden">
                {/* HEADER */}
                <div className="px-7 py-6 border-b border-[#f3f4f6]">
                  <h3 className="text-[24px] font-[700] tracking-[-0.5px] text-[#111827]">
                    Guidelines
                  </h3>
                </div>

                {/* CONTENT */}
                <div className="px-7 py-2">
                  {[
                    "Account holder name must match KYC documents",
                    "Upload clear and uncropped images",
                    "IFSC code should be accurate",
                    "Verification may take 24-48 hours",
                    "Only personal bank accounts allowed",
                  ].map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-3 py-5 border-b border-[#f3f4f6] last:border-0"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-[#111827] mt-2 shrink-0" />

                      <p className="text-[14px] text-gray-600 leading-relaxed">
                        {item}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* SUPPORT */}
              <div className="border border-[#eceff3] rounded-[28px] bg-white p-7">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl border border-[#eceff3] flex items-center justify-center shrink-0">
                    <FileText className="w-5 h-5 text-[#111827]" />
                  </div>

                  <div>
                    <h3 className="text-[24px] font-[700] tracking-[-0.5px] text-[#111827]">
                      Need Help?
                    </h3>

                    <p className="text-[14px] text-gray-500 mt-2 leading-relaxed">
                      Contact our support team for banking verification
                      assistance.
                    </p>

                    {/* BUTTON */}
                    <Button className="group relative overflow-hidden mt-6 h-11 px-6 rounded-2xl border border-orange-200 bg-white text-black text-sm font-semibold transition-all duration-500 hover:text-white">
                      {/* WATER */}
                      <span className="absolute inset-0 overflow-hidden rounded-2xl">
                        <span className="absolute bottom-0 left-0 w-full h-0 bg-orange-500 transition-all duration-500 ease-in-out group-hover:h-full" />

                        <span className="absolute -top-6 left-0 w-[200%] h-12 bg-white/20 rounded-[45%] animate-[wave_6s_linear_infinite]" />
                      </span>

                      <span className="relative z-10">Contact Support</span>
                    </Button>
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
