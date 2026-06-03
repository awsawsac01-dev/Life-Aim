"use client";

import React, { useState } from "react";
import Lottie from "lottie-react";

import progressAnimation from "@/public/animations/scan1.json";

import {
  BadgeCheck,
  Building2,
  CheckCircle2,
  CreditCard,
  FileCheck2,
  Landmark,
  ShieldCheck,
  Upload,
  UserSquare2,
} from "lucide-react";

import { DashboardSidebar } from "@/components/DashboardSidebar";
import { Button } from "@/components/ui/button";

export default function KycVerificationPage() {
  const [activeTab, setActiveTab] = useState("aadhaar");

  return (
    <div className="flex min-h-screen bg-[#f7f8fa] -ml-70">
      <DashboardSidebar role="client" />

      <main className="flex-1 overflow-auto">
        <div className="max-w-[1500px] mx-auto px-7 py-7">
          {/* HEADER */}
          <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-8 mb-8">
            {/* LEFT */}
            <div>
              <h1 className="text-[50px] md:text-[72px] leading-[0.9] tracking-[-5px] font-[800] text-[#111827] mt-7">
                KYC
                <span className="text-orange-500">.</span>
                <br />
                Verification
              </h1>

              <p className="text-[15px] text-gray-500 mt-6 max-w-2xl leading-relaxed">
                Complete your identity verification process to activate secure
                payouts, wallet access and business withdrawals.
              </p>
            </div>

            {/* RIGHT */}
            <div className=" px-7 py-6 flex items-center gap-6 min-w-[360px]">
              {/* LOTTIE */}
              <div className="w-[250px] h-[250px] shrink-0">
                <Lottie
                  animationData={progressAnimation}
                  loop={true}
                  className="w-full h-full"
                />
              </div>

              {/* CONTENT */}
            </div>
          </div>

          {/* FLOW */}
          <div className="mb-8 rounded-[36px] border border-[#e7ebf0] bg-white overflow-hidden">
            {/* TOP */}
            <div className="px-8 py-7 border-b border-[#eef2f6]">
              <div className="flex items-center justify-between flex-wrap gap-5">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-gray-400">
                    Verification Journey
                  </p>

                  <h2 className="text-[34px] font-[700] tracking-[-1px] text-[#111827] mt-4">
                    Complete Your KYC
                  </h2>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />

                  <span className="text-[13px] font-medium text-[#111827]">
                    Security Protected
                  </span>
                </div>
              </div>
            </div>

            {/* STEPS */}
            <div className="grid grid-cols-1 lg:grid-cols-3">
              {[
                {
                  title: "Aadhaar Verification",
                  desc: "Identity verified successfully",
                  status: "Completed",
                  icon: <UserSquare2 className="w-5 h-5 text-orange-500" />,
                  bg: "bg-orange-50",
                  border: "border-orange-100",
                  statusColor: "text-green-600",
                  dot: "bg-green-500",
                },

                {
                  title: "PAN Verification",
                  desc: "Waiting for approval review",
                  status: "Pending",
                  icon: <CreditCard className="w-5 h-5 text-blue-500" />,
                  bg: "bg-blue-50",
                  border: "border-blue-100",
                  statusColor: "text-yellow-600",
                  dot: "bg-yellow-500",
                },

                {
                  title: "Bank Account",
                  desc: "Required for withdrawals",
                  status: "Required",
                  icon: <Landmark className="w-5 h-5 text-violet-500" />,
                  bg: "bg-violet-50",
                  border: "border-violet-100",
                  statusColor: "text-orange-500",
                  dot: "bg-orange-500",
                },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className={`relative px-8 py-8 ${
                    idx !== 2 ? "lg:border-r border-[#eef2f6]" : ""
                  }`}
                >
                  {/* NUMBER */}
                  <div className="absolute top-7 right-7 text-[48px] font-[800] text-[#f3f4f6]">
                    0{idx + 1}
                  </div>

                  {/* ICON */}
                  <div
                    className={`w-16 h-16 rounded-[22px] border ${item.border} ${item.bg} flex items-center justify-center`}
                  >
                    {item.icon}
                  </div>

                  {/* TITLE */}
                  <h3 className="text-[24px] font-[700] tracking-[-1px] text-[#111827] mt-7">
                    {item.title}
                  </h3>

                  {/* DESC */}
                  <p className="text-[14px] text-gray-500 leading-relaxed mt-4 max-w-[280px]">
                    {item.desc}
                  </p>

                  {/* STATUS */}
                  <div className="mt-7 flex items-center gap-3">
                    <div className={`w-2.5 h-2.5 rounded-full ${item.dot}`} />

                    <span
                      className={`text-[13px] font-semibold ${item.statusColor}`}
                    >
                      {item.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* MAIN */}
          <div className="grid grid-cols-1 xl:grid-cols-[1fr_330px] gap-6">
            {/* LEFT */}
            <div className=" overflow-hidden">
              {/* TAB HEADER */}
              <div className="px-8 py-7 border-b border-[#eef2f6]">
                <div className="flex flex-wrap gap-3">
                  {[
                    {
                      key: "aadhaar",
                      label: "Aadhaar",
                      icon: <UserSquare2 className="w-4 h-4" />,
                    },

                    {
                      key: "pan",
                      label: "PAN Card",
                      icon: <CreditCard className="w-4 h-4" />,
                    },

                    {
                      key: "bank",
                      label: "Bank Details",
                      icon: <Building2 className="w-4 h-4" />,
                    },
                  ].map((tab) => (
                    <button
                      key={tab.key}
                      onClick={() => setActiveTab(tab.key)}
                      className={`h-12 px-6 rounded-2xl border text-[14px] font-semibold flex items-center gap-2 transition-all duration-300 ${
                        activeTab === tab.key
                          ? "bg-[#111827] border-[#111827] text-white"
                          : "border-[#e7ebf0] bg-white text-gray-600 hover:border-orange-200 hover:text-orange-500"
                      }`}
                    >
                      {tab.icon}
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* CONTENT */}
              <div className="p-8">
                {/* AADHAAR */}
                {activeTab === "aadhaar" && (
                  <div>
                    <div className="mb-8">
                      <h2 className="text-[32px] font-[700] tracking-[-1px] text-[#111827]">
                        Aadhaar Verification
                      </h2>

                      <p className="text-[14px] text-gray-500 mt-3">
                        Upload front and back side images clearly for identity
                        verification.
                      </p>
                    </div>

                    {/* UPLOADS */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                      {["Front Side", "Back Side"].map((item, idx) => (
                        <div
                          key={idx}
                          className="rounded-[28px] border border-dashed border-[#d9dee7] bg-[#fafbfc] p-8 text-center hover:border-orange-300 transition-all duration-300"
                        >
                          <div className="w-16 h-16 rounded-[20px] border border-[#e7ebf0] bg-white mx-auto flex items-center justify-center mb-6">
                            <Upload className="w-5 h-5 text-orange-500" />
                          </div>

                          <h3 className="text-[20px] font-[700] text-[#111827]">
                            Aadhaar {item}
                          </h3>

                          <p className="text-[13px] text-gray-500 mt-3">
                            JPG, PNG or PDF supported
                          </p>

                          <Button className="mt-6 h-12 px-7 rounded-2xl bg-[#111827] hover:bg-black text-white">
                            Upload File
                          </Button>
                        </div>
                      ))}
                    </div>

                    {/* FORM */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {["Aadhaar Number", "Full Name"].map((item, idx) => (
                        <div key={idx}>
                          <label className="block text-[14px] font-semibold text-[#111827] mb-3">
                            {item}
                          </label>

                          <input
                            type="text"
                            placeholder={`Enter ${item}`}
                            className="w-full h-14 rounded-2xl border border-[#e5e7eb] bg-white px-5 text-[15px] font-medium text-black placeholder:text-gray-400 outline-none transition-all duration-300 focus:border-orange-400 focus:ring-4 focus:ring-orange-100"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* PAN */}
                {activeTab === "pan" && (
                  <div>
                    <h2 className="text-[32px] font-[700] tracking-[-1px] text-[#111827]">
                      PAN Verification
                    </h2>

                    <p className="text-[14px] text-gray-500 mt-3 mb-8">
                      Upload PAN card for financial verification and tax
                      validation.
                    </p>

                    <div className="rounded-[30px] border border-dashed border-[#d9dee7] bg-[#fafbfc] p-10 text-center">
                      <div className="w-16 h-16 rounded-[20px] border border-[#e7ebf0] bg-white mx-auto flex items-center justify-center mb-6">
                        <Upload className="w-5 h-5 text-violet-500" />
                      </div>

                      <h3 className="text-[24px] font-[700] text-[#111827]">
                        Upload PAN Card
                      </h3>

                      <p className="text-[13px] text-gray-500 mt-3">
                        Upload clear PAN card image or PDF
                      </p>

                      <Button className="mt-7 h-12 px-7 rounded-2xl bg-[#111827] hover:bg-black text-white">
                        Upload PAN
                      </Button>
                    </div>
                  </div>
                )}

                {/* BANK */}
                {activeTab === "bank" && (
                  <div>
                    <h2 className="text-[32px] font-[700] tracking-[-1px] text-[#111827]">
                      Bank Details
                    </h2>

                    <p className="text-[14px] text-gray-500 mt-3 mb-8">
                      Add your account details for secure payouts and
                      withdrawals.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {[
                        "Account Holder Name",
                        "Bank Name",
                        "Account Number",
                        "IFSC Code",
                      ].map((item, idx) => (
                        <div key={idx}>
                          <label className="block text-[14px] font-semibold text-[#111827] mb-3">
                            {item}
                          </label>

                          <input
                            type="text"
                            placeholder={`Enter ${item}`}
                            className="w-full h-14 rounded-2xl border border-[#e5e7eb] bg-white px-5 text-[15px] font-medium text-black placeholder:text-gray-400 outline-none transition-all duration-300 focus:border-orange-400 focus:ring-4 focus:ring-orange-100"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* ACTIONS */}
                <div className="flex flex-wrap items-center gap-4 mt-10 pt-8 border-t border-[#eef2f6]">
                  {/* SUBMIT BUTTON */}
                  <Button className="group relative overflow-hidden h-12 px-8 rounded-2xl bg-orange-500 hover:bg-orange-500 text-white border border-orange-500">
                    {/* LIQUID FILL */}
                    <span className="absolute inset-0 overflow-hidden rounded-2xl">
                      <span className="absolute top-[-140%] right-[-120%] h-[260%] w-[220%] rotate-[25deg] bg-[#111827] transition-all duration-700 ease-out group-hover:top-[-40%] group-hover:right-[-20%]" />
                    </span>

                    {/* TEXT */}
                    <span className="relative z-10 text-[14px] font-semibold">
                      Submit Verification
                    </span>
                  </Button>

                  {/* SAVE BUTTON */}
                  <Button
                    variant="outline"
                    className="group relative overflow-hidden h-12 px-8 rounded-2xl border border-orange-500 bg-orange-500 hover:bg-orange-500 text-white"
                  >
                    {/* LIQUID FILL */}
                    <span className="absolute inset-0 overflow-hidden rounded-2xl">
                      <span className="absolute top-[-140%] right-[-120%] h-[260%] w-[220%] rotate-[25deg] bg-[#111827] transition-all duration-700 ease-out group-hover:top-[-40%] group-hover:right-[-20%]" />
                    </span>

                    {/* TEXT */}
                    <span className="relative z-10 text-[14px] font-semibold">
                      Save Draft
                    </span>
                  </Button>
                </div>
              </div>
            </div>

            {/* RIGHT */}
            <div className="space-y-5">
              {/* SECURITY */}
              <div className="rounded-[34px] border border-[#e7ebf0]  p-7">
                <div className="w-16 h-16 rounded-[22px] border border-[#eef2f6] bg-orange-50 flex items-center justify-center">
                  <ShieldCheck className="w-7 h-7 text-orange-500" />
                </div>

                <h3 className="text-[28px] font-[700] tracking-[-1px] text-[#111827] mt-7">
                  Secure Verification
                </h3>

                <p className="text-[14px] text-gray-500 leading-relaxed mt-5">
                  Your documents are securely encrypted and protected through
                  advanced verification systems.
                </p>

                <div className="mt-7 pt-5 border-t border-[#eef2f6] flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-500" />

                  <span className="text-[13px] font-medium text-[#111827]">
                    RBI Compliant Security
                  </span>
                </div>
              </div>

              {/* STATUS */}
              <div className="rounded-[34px] border border-[#e7ebf0]  p-7">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-gray-400">
                      Verification Status
                    </p>

                    <h3 className="text-[30px] font-[700] tracking-[-1px] text-[#111827] mt-4">
                      In Progress
                    </h3>
                  </div>

                  <div className="w-14 h-14 rounded-[18px] border border-[#eef2f6] bg-green-50 flex items-center justify-center">
                    <BadgeCheck className="w-7 h-7 text-green-500" />
                  </div>
                </div>

                <div className="mt-8 space-y-5">
                  {[
                    "Identity verification submitted",
                    "PAN review pending approval",
                    "Bank account verification required",
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-orange-500 mt-2" />

                      <p className="text-[14px] text-gray-600 leading-relaxed">
                        {item}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* HELP */}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
