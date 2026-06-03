"use client";

import React, { useState } from "react";
import Lottie from "lottie-react";

import supportAnimation from "@/public/animations/support.json";

import { DashboardSidebar } from "@/components/DashboardSidebar";

import {
  Headphones,
  MessageSquare,
  Mail,
  Phone,
  Clock3,
  CheckCircle2,
  Send,
  Search,
  HelpCircle,
  ChevronRight,
  ArrowUpRight,
  Sparkles,
  ShieldCheck,
} from "lucide-react";

export default function SupportCenterPage() {
  const [messageSent, setMessageSent] = useState(false);

  const faqs = [
    {
      question: "How do I withdraw my earnings?",
      answer: "Withdrawals can be requested securely from the payout section.",
    },

    {
      question: "How can I add new referrals?",
      answer: "Share your referral link directly from your network dashboard.",
    },

    {
      question: "How long do payouts take?",
      answer: "Payouts are usually processed within 24–48 business hours.",
    },

    {
      question: "How can I contact support?",
      answer: "You can contact us anytime using live chat or support tickets.",
    },
  ];

  const tickets = [
    {
      title: "Withdrawal Request Issue",
      status: "Resolved",
      date: "12 March 2026",
    },

    {
      title: "Referral Bonus Delay",
      status: "Pending",
      date: "10 March 2026",
    },

    {
      title: "Profile Verification",
      status: "In Review",
      date: "08 March 2026",
    },
  ];

  const handleSend = () => {
    setMessageSent(true);

    setTimeout(() => {
      setMessageSent(false);
    }, 3000);
  };

  return (
    <div className="flex min-h-screen bg-[#f6f8fc] overflow-hidden">
      <DashboardSidebar role="owner" />

      <main className="flex-1 w-full overflow-y-auto">
        <div className="w-full max-w-[1700px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 items-stretch">
            {/* LEFT SIDE */}
            <div className="relative overflow-hidden rounded-[36px]  min-h-[650px]">
              <div className="relative h-full flex flex-col">
                {/* TOP */}
                <div className="p-6 sm:p-8 pb-0">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                      <h2 className="text-[28px] sm:text-[34px] tracking-[-2px] font-semibold text-[#111111] leading-tight">
                        Live Assistance
                      </h2>

                      <p className="text-[14px] text-gray-500 mt-2">
                        Dedicated premium support system
                      </p>
                    </div>

                    <div className="w-fit px-4 py-2 rounded-full bg-[#eefbf3] text-green-600 text-[12px] font-semibold">
                      ONLINE
                    </div>
                  </div>
                </div>

                {/* LOTTIE */}
                <div className="flex-1 flex items-center justify-center px-4 sm:px-10 py-6">
                  <Lottie
                    animationData={supportAnimation}
                    loop={true}
                    className="w-full max-w-[420px]"
                  />
                </div>

                {/* BOTTOM CARDS */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-6 sm:p-8 pt-0">
                  <div className="rounded-[28px] border border-gray-200 bg-[#fafafa] p-5">
                    <div className="w-12 h-12 rounded-2xl bg-[#eef4ff] flex items-center justify-center">
                      <MessageSquare className="w-5 h-5 text-blue-500" />
                    </div>

                    <h3 className="text-[24px] sm:text-[28px] tracking-[-1px] font-semibold text-[#111111] mt-6">
                      2 mins
                    </h3>

                    <p className="text-[13px] text-gray-500 mt-1">
                      Average response time
                    </p>
                  </div>

                  <div className="rounded-[28px] border border-gray-200 bg-[#fafafa] p-5">
                    <div className="w-12 h-12 rounded-2xl bg-[#fff4ec] flex items-center justify-center">
                      <Sparkles className="w-5 h-5 text-orange-500" />
                    </div>

                    <h3 className="text-[24px] sm:text-[28px] tracking-[-1px] font-semibold text-[#111111] mt-6">
                      Premium
                    </h3>

                    <p className="text-[13px] text-gray-500 mt-1">
                      Priority assistance
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT SIDE */}
            <div className="space-y-6">
              {/* SUPPORT TICKETS */}
              <div className="rounded-[36px] border border-gray-200 bg-white p-6 sm:p-8">
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <h2 className="text-[26px] sm:text-[30px] tracking-[-1px] font-semibold text-[#111111]">
                      Support Tickets
                    </h2>

                    <p className="text-[14px] text-gray-500 mt-2">
                      Track all your latest support requests
                    </p>
                  </div>

                  <div className="w-14 h-14 rounded-2xl bg-[#f5f7fb] flex items-center justify-center">
                    <Headphones className="w-6 h-6 text-black" />
                  </div>
                </div>

                <div className="space-y-4">
                  {tickets.map((ticket, index) => (
                    <div
                      key={index}
                      className="group rounded-[28px] border border-gray-200 bg-[#fafafa] p-5 hover:bg-white hover:shadow-lg transition-all duration-300 cursor-pointer"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-start gap-4 min-w-0">
                          <div className="w-14 h-14 rounded-2xl bg-white border border-gray-200 flex items-center justify-center shrink-0">
                            <MessageSquare className="w-5 h-5 text-black" />
                          </div>

                          <div className="min-w-0">
                            <h3 className="text-[18px] font-semibold text-[#111111] truncate">
                              {ticket.title}
                            </h3>

                            <div className="flex items-center gap-2 mt-3">
                              <Clock3 className="w-4 h-4 text-gray-400" />

                              <p className="text-[13px] text-gray-500">
                                {ticket.date}
                              </p>
                            </div>
                          </div>
                        </div>

                        <div
                          className={`px-4 py-2 rounded-full text-[12px] font-semibold whitespace-nowrap ${
                            ticket.status === "Resolved"
                              ? "bg-[#eefbf3] text-green-600"
                              : ticket.status === "Pending"
                                ? "bg-[#fff7e8] text-orange-500"
                                : "bg-[#eef4ff] text-blue-500"
                          }`}
                        >
                          {ticket.status}
                        </div>
                      </div>

                      <div className="mt-5 flex items-center justify-between">
                        <div className="flex items-center gap-2 text-[13px] text-gray-500">
                          <ShieldCheck className="w-4 h-4" />
                          Ticket secured
                        </div>

                        <div className="flex items-center gap-1 text-[13px] font-medium text-black group-hover:translate-x-1 transition-all">
                          View
                          <ChevronRight className="w-4 h-4" />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* BUTTON */}
                <button className="w-full h-14 rounded-2xl bg-[#111111] hover:bg-orange-500 transition-all duration-300 text-white text-sm font-medium mt-6 flex items-center justify-center gap-2">
                  <ArrowUpRight className="w-4 h-4" />
                  Create New Ticket
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
