"use client";

import React from "react";

import {
  ArrowUpRight,
  CheckCircle2,
  GitBranch,
  Search,
  Sparkles,
  TrendingUp,
  Users,
  ShieldCheck,
} from "lucide-react";

import { DashboardSidebar } from "@/components/DashboardSidebar";
import { Button } from "@/components/ui/button";

export default function DownlineTeamPage() {
  const members = [
    {
      id: "LA100021",
      sponsor: "LA147344",
      level: "Level 1",
      joining: "15/05/2026",
      status: "Active",
      growth: "+18%",
    },

    {
      id: "LA100045",
      sponsor: "LA100021",
      level: "Level 2",
      joining: "13/05/2026",
      status: "Active",
      growth: "+12%",
    },

    {
      id: "LA100067",
      sponsor: "LA100045",
      level: "Level 3",
      joining: "11/05/2026",
      status: "Pending",
      growth: "+08%",
    },
  ];

  return (
    <div className="flex min-h-screen bg-[#f6f7fb] -ml-70">
      <DashboardSidebar role="client" />

      <main className="flex-1 overflow-auto">
        <div className="max-w-[1650px] mx-auto px-6 lg:px-8 py-8">
          {/* HERO */}
          <div className="relative mb-8 w-full">
            {/* MAIN CONTAINER */}
            <div className="w-full  overflow-hidden">
              <div className="p-6 lg:p-8 xl:p-9">
                {/* TOP */}
                <div className="flex items-center justify-between flex-wrap gap-4">
                  {/* LABEL */}
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#e5e7eb] px-4 py-2">
                    <div className="w-2 h-2 rounded-full bg-orange-500" />

                    <span className="text-[11px] uppercase tracking-[0.18em] font-medium text-[#111827]">
                      MLM Downline
                    </span>
                  </div>

                  {/* STATUS */}
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-green-500" />

                    <span className="text-[12px] font-medium text-gray-500">
                      Live Network
                    </span>
                  </div>
                </div>

                {/* TITLE */}
                <div className="mt-8">
                  <h1 className="text-[42px] md:text-[48px] xl:text-[57px] leading-[0.9]  font-[700] text-[#111827]">
                    Downline Structure
                  </h1>

                  <p className="text-[14px] text-gray-500 leading-relaxed mt-5 max-w-3xl">
                    Monitor your MLM hierarchy, leadership growth and team
                    analytics in real-time.
                  </p>
                </div>

                {/* STATS */}
                <div className="mt-10 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
                  {/* CARD */}
                  <div className="rounded-[26px] border border-[#edf1f5] p-5">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.16em] text-gray-400">
                          Total Team
                        </p>

                        <h3 className="text-[44px] leading-none tracking-[-3px] font-[700] text-[#111827] mt-4">
                          320
                        </h3>
                      </div>

                      <div className="w-12 h-12 rounded-[18px] border border-[#edf1f5] flex items-center justify-center">
                        <Users className="w-5 h-5 text-orange-500" />
                      </div>
                    </div>
                  </div>

                  {/* CARD */}
                  <div className="rounded-[26px] border border-[#edf1f5] p-5">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.16em] text-gray-400">
                          Active Team
                        </p>

                        <h3 className="text-[44px] leading-none tracking-[-3px] font-[700] text-[#111827] mt-4">
                          280
                        </h3>
                      </div>

                      <div className="w-12 h-12 rounded-[18px] border border-[#edf1f5] flex items-center justify-center">
                        <CheckCircle2 className="w-5 h-5 text-green-500" />
                      </div>
                    </div>
                  </div>

                  {/* CARD */}
                  <div className="rounded-[26px] border border-[#edf1f5] p-5">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.16em] text-gray-400">
                          Levels
                        </p>

                        <h3 className="text-[44px] leading-none tracking-[-3px] font-[700] text-orange-500 mt-4">
                          12
                        </h3>
                      </div>

                      <div className="w-12 h-12 rounded-[18px] border border-[#edf1f5] flex items-center justify-center">
                        <GitBranch className="w-5 h-5 text-orange-500" />
                      </div>
                    </div>
                  </div>

                  {/* CARD */}
                  <div className="rounded-[26px] border border-[#edf1f5] p-5">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.16em] text-gray-400">
                          Growth
                        </p>

                        <h3 className="text-[44px] leading-none tracking-[-3px] font-[700] text-[#111827] mt-4">
                          87%
                        </h3>
                      </div>

                      <div className="w-12 h-12 rounded-[18px] border border-[#edf1f5] flex items-center justify-center">
                        <ShieldCheck className="w-5 h-5 text-orange-500" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* SEARCH */}
                <div className="mt-10 flex flex-col xl:flex-row gap-4">
                  {/* INPUT */}
                  <div className="relative flex-1">
                    <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />

                    <input
                      type="text"
                      placeholder="Search member or sponsor ID..."
                      className="w-full h-14 rounded-[24px] border border-[#edf1f5] bg-transparent pl-14 pr-5 text-[14px] text-[#111827] placeholder:text-gray-400 outline-none focus:border-orange-300 transition-all duration-300"
                    />
                  </div>

                  {/* BUTTON */}
                  <Button className="group relative overflow-hidden h-14 px-8 rounded-[24px] border border-black bg-transparent hover:bg-transparent text-[#111827] shadow-none">
                    <span className="absolute inset-0 overflow-hidden rounded-[24px]">
                      <span className="absolute left-[-120%] top-0 h-[260%] w-[220%] rotate-[20deg] bg-orange-500 transition-all duration-700 ease-out group-hover:left-[-10%]" />
                    </span>

                    <span className="relative z-10 flex items-center text-[13px] font-medium transition-all duration-300 group-hover:text-white">
                      <Search className="w-4 h-4 mr-2" />
                      Search Network
                    </span>
                  </Button>
                </div>
              </div>
            </div>
          </div>
          {/* MEMBERS */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
            {members.map((member, index) => (
              <div
                key={index}
                className="group rounded-[38px] border border-[#e8edf2] bg-white overflow-hidden hover:border-black transition-all duration-300"
              >
                {/* TOP */}
                <div className="p-7 border-b border-[#eef2f6]">
                  <div className="flex items-start justify-between">
                    {/* LEFT */}
                    <div className="flex items-center gap-5">
                      {/* ICON */}
                      <div className="w-18 h-18 rounded-[28px] border border-[#eceff3] flex items-center justify-center shrink-0">
                        <GitBranch className="w-8 h-8 text-orange-500" />
                      </div>

                      {/* INFO */}
                      <div>
                        <div className="flex items-center gap-3 flex-wrap">
                          <h2 className="text-[34px] leading-none tracking-[-2px] font-[700] text-black">
                            {member.id}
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
                          Sponsor ID : {member.sponsor}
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
                    {/* LEVEL */}
                    <div className="rounded-[24px] border border-[#edf1f5] p-5">
                      <p className="text-[11px] uppercase tracking-[0.18em] text-gray-400">
                        Current Level
                      </p>

                      <h4 className="text-[18px] font-[600] text-orange-500 mt-4">
                        {member.level}
                      </h4>
                    </div>

                    {/* JOINING */}
                    <div className="rounded-[24px] border border-[#edf1f5] p-5">
                      <p className="text-[11px] uppercase tracking-[0.18em] text-gray-400">
                        Joining Date
                      </p>

                      <h4 className="text-[18px] font-[600] text-black mt-4">
                        {member.joining}
                      </h4>
                    </div>
                  </div>

                  {/* NOTE */}
                  <div className="mt-6 rounded-[26px] border border-[#edf1f5] p-6">
                    <p className="text-[11px] uppercase tracking-[0.18em] text-gray-400">
                      Team Analysis
                    </p>

                    <h3 className="text-[24px] leading-[1.1] tracking-[-1px] font-[700] text-[#111827] mt-4">
                      Strong Downline
                      <br />
                      Contribution
                    </h3>

                    <p className="text-[13px] text-gray-500 leading-relaxed mt-4">
                      This member is contributing effectively to your MLM
                      structure and increasing network performance.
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
                        Growing Network
                      </h4>
                    </div>
                  </div>

                  {/* BUTTON */}
                  <button className="group flex items-center gap-2 text-[14px] font-medium text-black hover:text-orange-500 transition-all duration-300">
                    View Details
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
