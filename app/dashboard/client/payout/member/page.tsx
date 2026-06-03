"use client";

import React from "react";

import {
  Download,
  IndianRupee,
  Wallet,
  Search,
  ArrowUpRight,
  CheckCircle2,
  Building2,
} from "lucide-react";

import { DashboardSidebar } from "@/components/DashboardSidebar";
import { Button } from "@/components/ui/button";

export default function MemberPayoutPage() {
  const payoutData = [
    {
      member: "LA147344",
      name: "Usman",
      utr: "UTR873434",
      mobile: "9876543210",
      date: "15/05/2026",
      bank: "SBI",
      branch: "Kadapa",
      ifsc: "SBIN000123",
      accno: "XXXX2345",
      holder: "Shaik Usman",
      income: "₹25,000",
    },

    {
      member: "LA147875",
      name: "Rahul",
      utr: "UTR547845",
      mobile: "9845123654",
      date: "16/05/2026",
      bank: "HDFC",
      branch: "Hyderabad",
      ifsc: "HDFC000542",
      accno: "XXXX7854",
      holder: "Rahul Kumar",
      income: "₹42,500",
    },

    {
      member: "LA147998",
      name: "Arjun",
      utr: "UTR985421",
      mobile: "9987456321",
      date: "17/05/2026",
      bank: "ICICI",
      branch: "Bangalore",
      ifsc: "ICIC000874",
      accno: "XXXX6541",
      holder: "Arjun Reddy",
      income: "₹18,000",
    },
  ];

  return (
    <div className="flex min-h-screen bg-white -ml-70">
      <DashboardSidebar role="client" />

      <main className="flex-1 overflow-auto">
        <div className="max-w-[1650px] mx-auto px-6 lg:px-8 py-7">
          {/* HEADER */}
          <div className="flex flex-col xl:flex-row xl:items-end xl:justify-between gap-6 mb-8">
            {/* LEFT */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-2 h-2 rounded-full bg-black" />

                <span className="text-[13px] font-medium text-gray-500">
                  Member Payout Management
                </span>
              </div>

              <h1 className="text-[38px] md:text-[46px] font-[700] tracking-[-2px] leading-none text-black">
                Member Payouts
              </h1>

              <p className="text-[14px] text-gray-500 mt-4 max-w-2xl leading-relaxed">
                Track payout transfers, bank details and member transaction
                records.
              </p>
            </div>

            {/* EXPORT */}
            <Button className="h-12 px-6 rounded-2xl border border-black bg-black hover:bg-white hover:text-black text-white transition-all duration-300">
              <Download className="w-4 h-4 mr-2" />
              Export Report
            </Button>
          </div>

          {/* TOP STATS */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-7">
            {[
              {
                title: "Total Payout",
                value: "₹8.7L",
                icon: <IndianRupee className="w-5 h-5 text-black" />,
              },

              {
                title: "Members Paid",
                value: "248",
                icon: <Wallet className="w-5 h-5 text-black" />,
              },

              {
                title: "Bank Transfers",
                value: "124",
                icon: <Building2 className="w-5 h-5 text-black" />,
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="rounded-[26px] border border-[#eceff3] p-6"
              >
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-2xl border border-[#eceff3] flex items-center justify-center">
                    {item.icon}
                  </div>

                  <ArrowUpRight className="w-4 h-4 text-gray-400" />
                </div>

                <div className="mt-6">
                  <p className="text-[13px] text-gray-500">{item.title}</p>

                  <h3 className="text-[30px] font-[700] tracking-[-1px] text-black mt-2">
                    {item.value}
                  </h3>
                </div>
              </div>
            ))}
          </div>

          {/* SEARCH */}
          <div className="rounded-[24px] border border-[#eceff3] p-4 mb-7">
            <div className="relative max-w-md">
              <Search className="w-4 h-4 text-gray-400 absolute top-1/2 left-5 -translate-y-1/2" />

              <input
                type="text"
                placeholder="Search member..."
                className="w-full h-12 rounded-2xl border border-black bg-white pl-12 pr-4 text-black placeholder:text-gray-500 outline-none"
              />
            </div>
          </div>

          {/* PAYOUT LIST */}
          <div className="space-y-5">
            {payoutData.map((item, index) => (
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

                      {/* CONTENT */}
                      <div>
                        <div className="flex flex-wrap items-center gap-3">
                          <h2 className="text-[24px] font-[700] tracking-[-1px] text-black">
                            {item.member}
                          </h2>

                          <div className="h-8 px-3 rounded-full bg-green-50 border border-green-200 flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-green-500" />

                            <span className="text-[12px] font-medium text-green-600">
                              Paid
                            </span>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-5 mt-4">
                          <div>
                            <p className="text-[12px] text-gray-500">
                              Member Name
                            </p>

                            <h4 className="text-[14px] font-medium text-black mt-1">
                              {item.name}
                            </h4>
                          </div>

                          <div>
                            <p className="text-[12px] text-gray-500">Mobile</p>

                            <h4 className="text-[14px] font-medium text-black mt-1">
                              {item.mobile}
                            </h4>
                          </div>

                          <div>
                            <p className="text-[12px] text-gray-500">
                              UTR Number
                            </p>

                            <h4 className="text-[14px] font-medium text-black mt-1">
                              {item.utr}
                            </h4>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* RIGHT */}
                    <div className="text-left xl:text-right">
                      <p className="text-[12px] text-gray-500">Total Income</p>

                      <h3 className="text-[34px] font-[700] tracking-[-1px] text-black mt-2">
                        {item.income}
                      </h3>

                      <div className="flex items-center gap-2 xl:justify-end mt-3">
                        <CheckCircle2 className="w-4 h-4 text-green-600" />

                        <span className="text-[12px] text-green-600 font-medium">
                          Transfer Successful
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* BOTTOM */}
                <div className="grid grid-cols-1 md:grid-cols-5 gap-5 px-6 py-5 border-t border-[#f3f4f6] bg-[#fafafa]">
                  <div>
                    <p className="text-[12px] text-gray-500">Bank Name</p>

                    <h4 className="text-[14px] font-medium text-black mt-1">
                      {item.bank}
                    </h4>
                  </div>

                  <div>
                    <p className="text-[12px] text-gray-500">Branch</p>

                    <h4 className="text-[14px] font-medium text-black mt-1">
                      {item.branch}
                    </h4>
                  </div>

                  <div>
                    <p className="text-[12px] text-gray-500">IFSC Code</p>

                    <h4 className="text-[14px] font-medium text-black mt-1">
                      {item.ifsc}
                    </h4>
                  </div>

                  <div>
                    <p className="text-[12px] text-gray-500">Account Number</p>

                    <h4 className="text-[14px] font-medium text-black mt-1">
                      {item.accno}
                    </h4>
                  </div>

                  <div>
                    <p className="text-[12px] text-gray-500">Account Holder</p>

                    <h4 className="text-[14px] font-medium text-black mt-1">
                      {item.holder}
                    </h4>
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
