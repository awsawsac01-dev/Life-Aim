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
    <div className="flex min-h-screen bg-[#f6f8fc] -ml-70">
      <DashboardSidebar role="client" />

      <main className="flex-1 overflow-auto">
        <div className="max-w-[1650px] mx-auto px-7 py-7">
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-7 items-stretch">
            <div className="relative overflow-hidden  min-h-[760px]">
              {/* Background */}
              <div className="absolute inset-0 bg-tranparent" />

              <div className="relative h-full flex flex-col">
                {/* TOP */}
                <div className="p-8 pb-0">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-[34px] tracking-[-2px] font-semibold text-[#111111]">
                        Live Assistance
                      </h2>

                      <p className="text-[14px] text-gray-500 mt-2">
                        Dedicated premium support system
                      </p>
                    </div>

                    <div className="px-4 py-2 rounded-full bg-[#eefbf3] text-green-600 text-[12px] font-semibold">
                      ONLINE
                    </div>
                  </div>
                </div>

                {/* LOTTIE */}
                <div className="flex-1 flex items-center justify-center px-10">
                  <Lottie
                    animationData={supportAnimation}
                    loop={true}
                    className="w-full max-w-[440px]"
                  />
                </div>

                {/* BOTTOM CARDS */}
                <div className="grid grid-cols-2 gap-5 p-8 pt-0">
                  <div className="rounded-[28px] border border-gray-200 bg-[#fafafa] p-5">
                    <div className="w-12 h-12 rounded-2xl bg-[#eef4ff] flex items-center justify-center">
                      <MessageSquare className="w-5 h-5 text-blue-500" />
                    </div>

                    <h3 className="text-[28px] tracking-[-1px] font-semibold text-[#111111] mt-6">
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

                    <h3 className="text-[28px] tracking-[-1px] font-semibold text-[#111111] mt-6">
                      Premium
                    </h3>

                    <p className="text-[13px] text-gray-500 mt-1">
                      Priority assistance
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="space-y-6">
              {/* CONTACT FORM */}
              <div className="rounded-[40px] border border-gray-200 bg-white p-8">
                <h2 className="text-[30px] tracking-[-1px] font-semibold text-[#111111]">
                  Contact Support
                </h2>

                <p className="text-[14px] text-gray-500 mt-2">
                  Submit your issue directly to our team
                </p>

                <div className="space-y-4 mt-8">
                  <input
                    type="text"
                    placeholder="Your Name"
                    className="w-full h-12 rounded-2xl border border-gray-200 bg-[#fafafa] px-4 text-[14px] text-black outline-none focus:border-orange-500 transition-all"
                  />

                  <input
                    type="email"
                    placeholder="Your Email"
                    className="w-full h-12 rounded-2xl border border-gray-200 bg-[#fafafa] px-4 text-[14px] text-black outline-none focus:border-orange-500 transition-all"
                  />

                  <textarea
                    rows={5}
                    placeholder="Describe your issue..."
                    className="w-full rounded-2xl border border-gray-200 bg-[#fafafa] p-4 text-[14px] text-black outline-none resize-none focus:border-orange-500 transition-all"
                  />

                  <button
                    onClick={handleSend}
                    className={`w-full h-12 rounded-2xl text-white text-sm font-medium transition-all duration-300 cursor-pointer flex items-center justify-center gap-2 ${
                      messageSent
                        ? "bg-green-500"
                        : "bg-[#111111] hover:bg-orange-500"
                    }`}
                  >
                    <Send className="w-4 h-4" />

                    {messageSent ? "Message Sent" : "Send Message"}
                  </button>
                </div>
              </div>

              {/* TICKETS */}
            </div>
          </div>

          {/* BOTTOM */}
          <div className="grid grid-cols-1 2xl:grid-cols-[1fr_420px] gap-6">
            {/* FAQ */}

            {/* RIGHT SIDE */}
          </div>
        </div>
      </main>
    </div>
  );
}
