"use client";

import React from "react";

import {
  ArrowUpRight,
  CheckCircle2,
  Search,
  Sparkles,
  TrendingUp,
  UserPlus,
  Users,
} from "lucide-react";

import { DashboardSidebar } from "@/components/DashboardSidebar";
import { Button } from "@/components/ui/button";

export default function DirectTeamPage() {
  const directMembers = [
    {
      id: "LA100001",
      name: "Rahul Kumar",
      mobile: "9876543210",
      joining: "15/05/2026",
      status: "Active",
      growth: "+12%",
    },

    {
      id: "LA100002",
      name: "Kiran",
      mobile: "9876543211",
      joining: "14/05/2026",
      status: "Active",
      growth: "+18%",
    },

    {
      id: "LA100003",
      name: "Arjun",
      mobile: "9876543212",
      joining: "12/05/2026",
      status: "Pending",
      growth: "+08%",
    },
  ];

  return (
    <div className="flex min-h-screen bg-[#f6f7fb] -ml-70">
      <DashboardSidebar role="client" />

      <main className="flex-1 overflow-auto">
        <div className="max-w-[1650px] mx-auto px-6 lg:px-8 py-8">
          <div className="relative mb-8">
            {/* BACKGROUND SHAPES */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden rounded-[50px]">
              <div className="absolute top-[-120px] right-[-120px] w-[320px] h-[320px] rounded-full bg-orange-100 blur-3xl opacity-70" />

              <div className="absolute bottom-[-140px] left-[-120px] w-[320px] h-[320px] rounded-full bg-[#eef2f6] blur-3xl opacity-80" />
            </div>

            {/* MAIN CONTAINER */}
            <div className="relative z-10  overflow-hidden">
              <div className="grid grid-cols-1 xl:grid-cols-[1fr_420px]">
                {/* LEFT */}
                <div className="p-7 lg:p-10">
                  {/* MINI TOP */}
                  <div className="flex items-center justify-between flex-wrap gap-5">
                    {/* LABEL */}
                    <div className="inline-flex items-center gap-2 rounded-full bg-black px-5 py-2">
                      <div className="w-2 h-2 rounded-full bg-orange-400" />

                      <span className="text-[11px] uppercase tracking-[0.22em] font-medium text-white">
                        Direct Team Hub
                      </span>
                    </div>

                    {/* LIVE */}
                    <div className="flex items-center gap-3">
                      <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />

                      <span className="text-[13px] font-medium text-black">
                        Live Activity
                      </span>
                    </div>
                  </div>

                  {/* HERO */}
                  <div className="mt-10 max-w-4xl">
                    <h1 className="text-[50px] md:text-[60px] font-[800] text-[#111827]">
                      Team Network
                    </h1>

                    <p className="text-[15px] text-gray-500 leading-relaxed mt-8 max-w-2xl">
                      Monitor referral growth, analyze direct member performance
                      and manage your complete network ecosystem with a modern
                      premium dashboard experience.
                    </p>
                  </div>

                  {/* FLOAT STATS */}
                  <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-5">
                    {/* CARD */}
                    <div className="group relative rounded-[32px] bg-[#f8fafc] p-6 overflow-hidden hover:-translate-y-1 transition-all duration-300">
                      <div className="absolute top-0 left-0 w-full h-1 bg-orange-500 scale-x-0 group-hover:scale-x-100 origin-left transition-all duration-500" />

                      <div className="flex items-start justify-between">
                        <div>
                          <p className="text-[11px] uppercase tracking-[0.18em] text-gray-400">
                            Direct Team
                          </p>

                          <h3 className="text-[52px] leading-none tracking-[-3px] font-[700] text-black mt-5">
                            25
                          </h3>
                        </div>

                        <div className="w-14 h-14 rounded-[22px] bg-white flex items-center justify-center shadow-sm">
                          <Users className="w-6 h-6 text-orange-500" />
                        </div>
                      </div>
                    </div>

                    {/* CARD */}
                    <div className="group relative rounded-[32px] bg-[#f8fafc] p-6 overflow-hidden hover:-translate-y-1 transition-all duration-300">
                      <div className="absolute top-0 left-0 w-full h-1 bg-green-500 scale-x-0 group-hover:scale-x-100 origin-left transition-all duration-500" />

                      <div className="flex items-start justify-between">
                        <div>
                          <p className="text-[11px] uppercase tracking-[0.18em] text-gray-400">
                            Active Users
                          </p>

                          <h3 className="text-[52px] leading-none tracking-[-3px] font-[700] text-black mt-5">
                            22
                          </h3>
                        </div>

                        <div className="w-14 h-14 rounded-[22px] bg-white flex items-center justify-center shadow-sm">
                          <CheckCircle2 className="w-6 h-6 text-green-500" />
                        </div>
                      </div>
                    </div>

                    {/* CARD */}
                    <div className="group relative rounded-[32px] bg-[#f8fafc] p-6 overflow-hidden hover:-translate-y-1 transition-all duration-300">
                      <div className="absolute top-0 left-0 w-full h-1 bg-black scale-x-0 group-hover:scale-x-100 origin-left transition-all duration-500" />

                      <div className="flex items-start justify-between">
                        <div>
                          <p className="text-[11px] uppercase tracking-[0.18em] text-gray-400">
                            Team Growth
                          </p>

                          <h3 className="text-[52px] leading-none tracking-[-3px] font-[700] text-orange-500 mt-5">
                            +18%
                          </h3>
                        </div>

                        <div className="w-14 h-14 rounded-[22px] bg-white flex items-center justify-center shadow-sm">
                          <TrendingUp className="w-6 h-6 text-orange-500" />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* SEARCH */}
                  <div className="mt-12 flex flex-col lg:flex-row gap-4">
                    {/* INPUT */}
                    <div className="relative flex-1">
                      <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />

                      <input
                        type="text"
                        placeholder="Search direct member..."
                        className="w-full h-16 rounded-[30px] bg-[#f8fafc] border-0 pl-15 pr-6 text-[15px] text-black placeholder:text-gray-400 outline-none focus:ring-2 focus:ring-orange-500/20 transition-all duration-300"
                      />
                    </div>

                    {/* BUTTON */}
                    <Button className="group h-16 px-9 rounded-[30px] bg-black hover:bg-black text-white relative overflow-hidden">
                      {/* ANIMATION */}
                      <span className="absolute inset-0 overflow-hidden rounded-[30px]">
                        <span className="absolute left-[-120%] top-0 h-[260%] w-[220%] rotate-[20deg] bg-orange-500 transition-all duration-700 ease-out group-hover:left-[-10%]" />
                      </span>

                      <span className="relative z-10 flex items-center text-[14px] font-medium">
                        <Search className="w-4 h-4 mr-2" />
                        Search Members
                      </span>
                    </Button>
                  </div>
                </div>

                {/* RIGHT */}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
            {directMembers.map((member, index) => (
              <div
                key={index}
                className="group rounded-[38px] border border-[#e8edf2] bg-white overflow-hidden hover:border-black transition-all duration-300"
              >
                {/* TOP */}
                <div className="p-7 border-b border-[#eef2f6]">
                  <div className="flex items-start justify-between">
                    {/* LEFT */}
                    <div className="flex items-center gap-5">
                      {/* AVATAR */}
                      <div className="w-18 h-18 rounded-[28px] border border-[#eceff3] flex items-center justify-center shrink-0">
                        <UserPlus className="w-8 h-8 text-orange-500" />
                      </div>

                      {/* INFO */}
                      <div>
                        <div className="flex items-center gap-3 flex-wrap">
                          <h2 className="text-[34px] leading-none tracking-[-2px] font-[700] text-black">
                            {member.name}
                          </h2>

                          <div
                            className={`px-4 py-2 rounded-full text-[12px] font-medium ${
                              member.status === "Active"
                                ? "bg-green-50 text-green-600"
                                : "bg-yellow-50 text-yellow-600"
                            }`}
                          >
                            {member.status}
                          </div>
                        </div>

                        <p className="text-[14px] text-gray-500 mt-4">
                          Member ID : {member.id}
                        </p>
                      </div>
                    </div>

                    {/* GROWTH */}
                    <div className="text-right">
                      <p className="text-[11px] uppercase tracking-[0.18em] text-gray-400">
                        Growth
                      </p>

                      <h3 className="text-[26px] font-[700] text-orange-500 mt-3">
                        {member.growth}
                      </h3>
                    </div>
                  </div>
                </div>

                {/* CENTER */}
                <div className="p-7">
                  <div className="grid grid-cols-2 gap-5">
                    {/* MOBILE */}
                    <div className="rounded-[24px] border border-[#edf1f5] p-5">
                      <p className="text-[11px] uppercase tracking-[0.18em] text-gray-400">
                        Mobile
                      </p>

                      <h4 className="text-[18px] font-[600] text-black mt-4">
                        {member.mobile}
                      </h4>
                    </div>

                    {/* JOINING */}
                    <div className="rounded-[24px] border border-[#edf1f5] p-5">
                      <p className="text-[11px] uppercase tracking-[0.18em] text-gray-400">
                        Joining
                      </p>

                      <h4 className="text-[18px] font-[600] text-black mt-4">
                        {member.joining}
                      </h4>
                    </div>
                  </div>

                  {/* NOTE */}
                  <div className="mt-6 rounded-[26px] border border-[#edf1f5] p-6">
                    <p className="text-[11px] uppercase tracking-[0.18em] text-gray-400">
                      Performance Note
                    </p>

                    <h3 className="text-[24px] leading-[1.1] tracking-[-1px] font-[700] text-[#111827] mt-4">
                      Excellent Referral
                      <br />
                      Contribution
                    </h3>

                    <p className="text-[13px] text-gray-500 leading-relaxed mt-4">
                      This member is actively contributing to team growth and
                      generating strong network activity.
                    </p>
                  </div>
                </div>

                {/* FOOTER */}
                <div className="px-7 py-6 border-t border-[#eef2f6] flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-2xl border border-[#eceff3] flex items-center justify-center">
                      <TrendingUp className="w-5 h-5 text-orange-500" />
                    </div>

                    <div>
                      <p className="text-[12px] text-gray-500">
                        Team Performance
                      </p>

                      <h4 className="text-[15px] font-medium text-black mt-1">
                        Strong Growth
                      </h4>
                    </div>
                  </div>

                  {/* BUTTON */}
                  <button className="group flex items-center gap-2 text-[14px] font-medium text-black hover:text-orange-500 transition-all duration-300">
                    View Profile
                    <ArrowUpRight className="w-4 h-4 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
