"use client";

import React from "react";

import {
  Download,
  Eye,
  FileText,
  Receipt,
  Search,
  CheckCircle2,
  Clock3,
  ArrowUpRight,
} from "lucide-react";

import { DashboardSidebar } from "@/components/DashboardSidebar";
import { Button } from "@/components/ui/button";

export default function InvoiceListPage() {
  const invoices = [
    {
      id: "INV002/2026",
      date: "15 May 2026",
      amount: "₹37,000",
      status: "Pending",
    },

    {
      id: "INV004/2026",
      date: "16 May 2026",
      amount: "₹1,85,000",
      status: "Delivered",
    },

    {
      id: "INV007/2026",
      date: "17 May 2026",
      amount: "₹5,55,000",
      status: "Processing",
    },
  ];

  return (
    <div className="flex min-h-screen bg-white -ml-70">
      <DashboardSidebar role="client" />

      <main className="flex-1 overflow-auto">
        <div className="max-w-[1500px] mx-auto px-6 lg:px-8 py-7">
          {/* TOP HEADER */}
          <div className="flex flex-col xl:flex-row xl:items-end xl:justify-between gap-6 mb-8">
            {/* LEFT */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-2 h-2 rounded-full bg-black" />

                <span className="text-[13px] font-medium text-gray-500">
                  Invoice Management
                </span>
              </div>

              <h1 className="text-[38px] md:text-[46px] font-[700] tracking-[-2px] leading-none text-black">
                Invoice List
              </h1>

              <p className="text-[14px] text-gray-500 mt-4 max-w-2xl leading-relaxed">
                View invoice details, download reports and track billing status.
              </p>
            </div>

            {/* RIGHT */}
            <Button className="h-12 px-6 rounded-2xl border border-black bg-black hover:bg-white hover:text-black text-white transition-all duration-300">
              <Download className="w-4 h-4 mr-2" />
              Export Invoices
            </Button>
          </div>

          {/* SEARCH */}
          <div className="border border-[#eceff3] rounded-[24px] p-4 mb-7">
            <div className="relative max-w-md">
              <Search className="w-4 h-4 text-gray-400 absolute top-1/2 left-5 -translate-y-1/2" />

              <input
                type="text"
                placeholder="Search invoice..."
                className="w-full h-12 rounded-2xl border border-black bg-white pl-12 pr-4 text-black placeholder:text-gray-500 outline-none"
              />
            </div>
          </div>

          {/* SMALL STATS */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-7">
            {[
              {
                title: "Total Invoices",
                value: "124",
                icon: <Receipt className="w-5 h-5 text-black" />,
              },

              {
                title: "Delivered",
                value: "98",
                icon: <CheckCircle2 className="w-5 h-5 text-green-600" />,
              },

              {
                title: "Pending",
                value: "12",
                icon: <Clock3 className="w-5 h-5 text-yellow-600" />,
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

          {/* INVOICE TABLE */}
          <div className="rounded-[28px] border border-[#eceff3] overflow-hidden">
            {/* TABLE HEADER */}
            <div className="hidden lg:grid grid-cols-[1.3fr_1fr_1fr_1fr_1.2fr] gap-5 px-7 py-5 border-b border-[#f3f4f6] bg-[#fafafa]">
              <p className="text-[13px] font-medium text-gray-500">
                Invoice ID
              </p>

              <p className="text-[13px] font-medium text-gray-500">Date</p>

              <p className="text-[13px] font-medium text-gray-500">Amount</p>

              <p className="text-[13px] font-medium text-gray-500">Status</p>

              <p className="text-[13px] font-medium text-gray-500 text-right">
                Actions
              </p>
            </div>

            {/* ROWS */}
            <div>
              {invoices.map((invoice, idx) => (
                <div
                  key={idx}
                  className="grid grid-cols-1 lg:grid-cols-[1.3fr_1fr_1fr_1fr_1.2fr] gap-5 px-7 py-6 border-b border-[#f3f4f6] last:border-0 hover:bg-[#fafafa] transition-all duration-300"
                >
                  {/* INVOICE */}
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl border border-[#eceff3] flex items-center justify-center shrink-0">
                      <FileText className="w-5 h-5 text-black" />
                    </div>

                    <div>
                      <p className="text-[15px] font-[600] text-black">
                        {invoice.id}
                      </p>

                      <span className="text-[12px] text-gray-500">
                        Billing Invoice
                      </span>
                    </div>
                  </div>

                  {/* DATE */}
                  <div className="flex items-center">
                    <p className="text-[14px] text-black">{invoice.date}</p>
                  </div>

                  {/* AMOUNT */}
                  <div className="flex items-center">
                    <h3 className="text-[18px] font-[700] text-black">
                      {invoice.amount}
                    </h3>
                  </div>

                  {/* STATUS */}
                  <div className="flex items-center">
                    <div
                      className={`h-9 px-4 rounded-full border flex items-center gap-2 w-fit ${
                        invoice.status === "Delivered"
                          ? "bg-green-50 border-green-200"
                          : invoice.status === "Pending"
                            ? "bg-yellow-50 border-yellow-200"
                            : "bg-blue-50 border-blue-200"
                      }`}
                    >
                      <div
                        className={`w-2 h-2 rounded-full ${
                          invoice.status === "Delivered"
                            ? "bg-green-500"
                            : invoice.status === "Pending"
                              ? "bg-yellow-500"
                              : "bg-blue-500"
                        }`}
                      />

                      <span
                        className={`text-[12px] font-medium ${
                          invoice.status === "Delivered"
                            ? "text-green-600"
                            : invoice.status === "Pending"
                              ? "text-yellow-600"
                              : "text-blue-600"
                        }`}
                      >
                        {invoice.status}
                      </span>
                    </div>
                  </div>

                  {/* ACTIONS */}
                  <div className="flex items-center lg:justify-end gap-3">
                    <Button className="h-11 px-5 rounded-2xl border border-black bg-black hover:bg-white hover:text-black text-white transition-all duration-300">
                      <Eye className="w-4 h-4 mr-2" />
                      View
                    </Button>

                    <Button
                      variant="outline"
                      className="h-11 px-5 rounded-2xl border border-black bg-white text-black hover:bg-black hover:text-white transition-all duration-300"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      PDF
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
