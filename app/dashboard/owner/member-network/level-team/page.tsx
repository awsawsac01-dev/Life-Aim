"use client";

import { DashboardSidebar } from "@/components/DashboardSidebar";
import { Search, ChevronRight } from "lucide-react";

export default function Page() {
  const teamMembers = [
    {
      id: "LA100001",
      name: "LIFE AIM MULTI TRADE",
      level: "Level 1",
      joinDate: "14/05/2026",
      status: "Active",
      side: "Left",
      income: "₹48,000",
    },
    {
      id: "LA183474",
      name: "SM Shafi",
      level: "Level 2",
      joinDate: "15/05/2026",
      status: "Active",
      side: "Right",
      income: "₹17,200",
    },
    {
      id: "LA147344",
      name: "Siddiq",
      level: "Level 3",
      joinDate: "15/05/2026",
      status: "Pending",
      side: "Right",
      income: "₹9,400",
    },
    {
      id: "LA588550",
      name: "Basha",
      level: "Level 2",
      joinDate: "16/05/2026",
      status: "Active",
      side: "Left",
      income: "₹12,700",
    },
  ];

  return (
    <div className="flex min-h-screen bg-[#f5f6f8]">
      <DashboardSidebar role="owner" />

      <div className="flex-1 overflow-hidden">
        <div className="max-w-[1600px] mx-auto px-4 md:px-8 py-7">
          {/* HEADER */}
          <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-6 mb-8">
            <div>
              <p className="text-sm font-medium text-gray-400 mb-3">
                Network Management
              </p>

              <h1 className="text-[38px] md:text-[48px] leading-none font-bold text-[#111827]">
                Downline Team
              </h1>

              <p className="text-gray-500 mt-4 text-[15px]">
                Monitor team structure, member activity and income performance.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button className="h-11 px-5 rounded-xl border border-black/10 bg-white text-sm font-medium hover:bg-black hover:text-white transition-all">
                Analytics
              </button>

              <button className="h-11 px-5 rounded-xl bg-[#ff7a00] text-white text-sm font-medium hover:opacity-90 transition-all">
                Export
              </button>
            </div>
          </div>

          {/* STATS */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
            {[
              {
                title: "Total Team",
                value: "248",
              },
              {
                title: "Active Levels",
                value: "12",
              },
              {
                title: "Team Income",
                value: "₹87K",
              },
              {
                title: "Growth",
                value: "+18%",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="rounded-2xl bg-white border border-black/5 p-6"
              >
                <p className="text-sm text-gray-400 font-medium">
                  {item.title}
                </p>

                <h2 className="text-[34px] leading-none font-bold text-[#111827] mt-4">
                  {item.value}
                </h2>
              </div>
            ))}
          </div>

          {/* MAIN */}
          <div className="rounded-[28px] bg-white border border-black/5 overflow-hidden">
            {/* TOP */}
            <div className="p-6 border-b border-black/5">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
                <div>
                  <h2 className="text-[28px] font-bold text-[#111827]">
                    Team Members
                  </h2>

                  <p className="text-sm text-gray-400 mt-2">
                    All downline team members and network details
                  </p>
                </div>

                {/* SEARCH */}
                <div className="relative w-full lg:w-[360px]">
                  <Search
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    placeholder="Search members..."
                    className="w-full h-11 rounded-xl border border-black/10 bg-[#fafafa] pl-11 pr-4 text-sm outline-none focus:border-[#ff7a00]"
                  />
                </div>
              </div>
            </div>

            {/* TABLE HEADER */}
            <div className="hidden xl:grid grid-cols-[1.7fr_1fr_1fr_1fr_1fr_1fr_70px] gap-5 px-7 py-4 border-b border-black/5 bg-[#fafafa]">
              {[
                "Member",
                "Level",
                "Status",
                "Side",
                "Join Date",
                "Income",
                "",
              ].map((item, index) => (
                <div
                  key={index}
                  className="text-[11px] uppercase tracking-[2px] text-gray-400 font-semibold"
                >
                  {item}
                </div>
              ))}
            </div>

            {/* MEMBERS */}
            <div>
              {teamMembers.map((member, index) => (
                <div
                  key={index}
                  className="px-5 md:px-7 py-5 border-b border-black/5 last:border-none hover:bg-[#fafafa] transition-all"
                >
                  {/* DESKTOP */}
                  <div className="hidden xl:grid grid-cols-[1.7fr_1fr_1fr_1fr_1fr_1fr_70px] gap-5 items-center">
                    {/* MEMBER */}
                    <div className="flex items-center gap-4 min-w-0">
                      <div className="w-12 h-12 rounded-xl bg-[#ff7a00] text-white flex items-center justify-center text-sm font-bold shrink-0">
                        {member.name.charAt(0)}
                      </div>

                      <div className="min-w-0">
                        <h3 className="text-[15px] font-semibold text-[#111827] truncate">
                          {member.name}
                        </h3>

                        <p className="text-sm text-gray-400 mt-1 truncate">
                          {member.id}
                        </p>
                      </div>
                    </div>

                    {/* LEVEL */}
                    <div>
                      <div className="inline-flex px-3 py-2 rounded-lg bg-orange-50 text-[#ff7a00] text-sm font-medium">
                        {member.level}
                      </div>
                    </div>

                    {/* STATUS */}
                    <div>
                      <div
                        className={`inline-flex px-3 py-2 rounded-lg text-sm font-medium ${
                          member.status === "Active"
                            ? "bg-green-50 text-green-600"
                            : "bg-orange-50 text-orange-600"
                        }`}
                      >
                        {member.status}
                      </div>
                    </div>

                    {/* SIDE */}
                    <div className="text-sm font-medium text-[#111827]">
                      {member.side}
                    </div>

                    {/* JOIN */}
                    <div className="text-sm font-medium text-[#111827]">
                      {member.joinDate}
                    </div>

                    {/* INCOME */}
                    <div className="text-[18px] font-bold text-[#111827]">
                      {member.income}
                    </div>

                    {/* ACTION */}
                    <div className="flex justify-end">
                      <button className="w-10 h-10 rounded-xl border border-black/10 flex items-center justify-center hover:bg-[#ff7a00] hover:text-white hover:border-[#ff7a00] transition-all">
                        <ChevronRight size={18} />
                      </button>
                    </div>
                  </div>

                  {/* MOBILE */}
                  <div className="xl:hidden">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-xl bg-[#ff7a00] text-white flex items-center justify-center text-sm font-bold shrink-0">
                          {member.name.charAt(0)}
                        </div>

                        <div>
                          <h3 className="text-[17px] font-semibold text-[#111827]">
                            {member.name}
                          </h3>

                          <p className="text-sm text-gray-400 mt-1">
                            {member.id}
                          </p>

                          <div className="flex flex-wrap items-center gap-2 mt-4">
                            <div className="px-3 py-1.5 rounded-lg bg-orange-50 text-[#ff7a00] text-xs font-medium">
                              {member.level}
                            </div>

                            <div
                              className={`px-3 py-1.5 rounded-lg text-xs font-medium ${
                                member.status === "Active"
                                  ? "bg-green-50 text-green-600"
                                  : "bg-orange-50 text-orange-600"
                              }`}
                            >
                              {member.status}
                            </div>
                          </div>
                        </div>
                      </div>

                      <button className="w-10 h-10 rounded-xl border border-black/10 flex items-center justify-center">
                        <ChevronRight size={18} />
                      </button>
                    </div>

                    <div className="mt-5 flex items-center justify-between">
                      <div>
                        <p className="text-[11px] uppercase tracking-wide text-gray-400 font-semibold">
                          Join Date
                        </p>

                        <h4 className="text-sm font-semibold text-[#111827] mt-2">
                          {member.joinDate}
                        </h4>
                      </div>

                      <div className="text-right">
                        <p className="text-[11px] uppercase tracking-wide text-gray-400 font-semibold">
                          Income
                        </p>

                        <h4 className="text-[22px] font-bold text-[#111827] mt-2">
                          {member.income}
                        </h4>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
