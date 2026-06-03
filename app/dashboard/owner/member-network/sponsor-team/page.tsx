"use client";

import { DashboardSidebar } from "@/components/DashboardSidebar";
import { Search, ChevronRight } from "lucide-react";

export default function Page() {
  const members = [
    {
      id: "LA183474",
      name: "SM Shafi",
      side: "Right",
      package: "Gold",
      income: "₹46,000",
      joins: "15/05/2026",
      status: "Active",
    },
    {
      id: "LA588550",
      name: "Basha",
      side: "Left",
      package: "Silver",
      income: "₹7,400",
      joins: "16/05/2026",
      status: "Active",
    },
    {
      id: "LA147344",
      name: "Siddiq",
      side: "Right",
      package: "Premium",
      income: "₹17,200",
      joins: "15/05/2026",
      status: "Pending",
    },
    {
      id: "LA867797",
      name: "Umar",
      side: "Left",
      package: "Starter",
      income: "₹9,800",
      joins: "15/05/2026",
      status: "Active",
    },
  ];

  return (
    <div className="flex min-h-screen bg-[#f4f5f7]">
      <DashboardSidebar role="owner" />

      <div className="flex-1">
        <div className="max-w-[1500px] mx-auto px-5 md:px-8 py-7">
          {/* HEADER */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-8">
            <div>
              <p className="text-sm text-gray-400 font-medium mb-2">
                Team Management
              </p>

              <h1 className="text-[38px] md:text-[46px] leading-none font-bold text-[#111827]">
                Direct Team
              </h1>

              <p className="text-gray-500 mt-4 text-[15px]">
                Manage sponsor members and referral performance.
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
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
            {[
              {
                title: "Members",
                value: "24",
              },
              {
                title: "Active",
                value: "18",
              },
              {
                title: "Income",
                value: "₹80K",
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
          <div className="rounded-3xl bg-white border border-black/5 overflow-hidden">
            {/* TOP */}
            <div className="p-6 border-b border-black/5">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
                <div>
                  <h2 className="text-[28px] font-bold text-[#111827]">
                    Sponsor Members
                  </h2>

                  <p className="text-sm text-gray-400 mt-2">
                    All direct referral members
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
            <div className="hidden xl:grid grid-cols-[1.6fr_1fr_1fr_1fr_1fr_70px] gap-5 px-7 py-4 border-b border-black/5 bg-[#fafafa]">
              {["Member", "Package", "Side", "Join Date", "Income", ""].map(
                (item, index) => (
                  <div
                    key={index}
                    className="text-[11px] uppercase tracking-[2px] text-gray-400 font-semibold"
                  >
                    {item}
                  </div>
                ),
              )}
            </div>

            {/* MEMBERS */}
            <div>
              {members.map((member, index) => (
                <div
                  key={index}
                  className="px-5 md:px-7 py-5 border-b border-black/5 last:border-none hover:bg-[#fafafa] transition-all"
                >
                  {/* DESKTOP */}
                  <div className="hidden xl:grid grid-cols-[1.6fr_1fr_1fr_1fr_1fr_70px] gap-5 items-center">
                    {/* MEMBER */}
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-[#ff7a00] text-white flex items-center justify-center text-sm font-bold">
                        {member.name.charAt(0)}
                      </div>

                      <div>
                        <h3 className="text-[15px] font-semibold text-[#111827]">
                          {member.name}
                        </h3>

                        <p className="text-sm text-gray-400 mt-1">
                          {member.id}
                        </p>
                      </div>
                    </div>

                    {/* PACKAGE */}
                    <div>
                      <div className="inline-flex px-3 py-2 rounded-lg bg-orange-50 text-[#ff7a00] text-sm font-medium">
                        {member.package}
                      </div>
                    </div>

                    {/* SIDE */}
                    <div className="text-sm font-medium text-[#111827]">
                      {member.side}
                    </div>

                    {/* JOIN */}
                    <div className="text-sm font-medium text-[#111827]">
                      {member.joins}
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
                        <div className="w-12 h-12 rounded-xl bg-[#ff7a00] text-white flex items-center justify-center text-sm font-bold">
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
                              {member.package}
                            </div>

                            <div className="px-3 py-1.5 rounded-lg border border-black/10 text-xs font-medium">
                              {member.side}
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
                          {member.joins}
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
