"use client";

import { useState } from "react";
import {
  Building2,
  ChevronDown,
  ChevronRight,
  Mail,
  ShieldCheck,
  User2,
} from "lucide-react";

import { DashboardSidebar } from "@/components/DashboardSidebar";

const organizationData = {
  members: [
    {
      id: "1",
      name: "Kristin Watson",
      email: "sara.cruz@example.com",
      status: "Active",
      role: "Owner",
      children: [
        {
          id: "2",
          name: "Darlene Robertson",
          email: "nathan.roberts@example.com",
          status: "Active",
          role: "Manager",
          children: [
            {
              id: "3",
              name: "Brooklyn Simmons",
              email: "bill.sanders@example.com",
              status: "Invite sent",
              role: "Team Lead",
              children: [],
            },
          ],
        },
        {
          id: "4",
          name: "Cody Fisher",
          email: "alma.lawson@example.com",
          status: "Active",
          role: "Developer",
          children: [],
        },
      ],
    },
  ],
};

export default function Page() {
  const [selectedMember, setSelectedMember] = useState<any>(
    organizationData.members[0],
  );

  const [expandedNodes, setExpandedNodes] = useState<any>({
    1: true,
    2: true,
  });

  const toggleNode = (id: string) => {
    setExpandedNodes((prev: any) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const renderTree = (member: any) => {
    const hasChildren = member.children.length > 0;
    const expanded = expandedNodes[member.id];

    return (
      <div key={member.id} className="flex flex-col items-center relative">
        {/* CARD */}
        <div
          onClick={() => setSelectedMember(member)}
          className={`w-[240px] rounded-[24px] border-2 border-dashed bg-white p-4 cursor-pointer transition-all duration-300 ${
            selectedMember.id === member.id
              ? "border-black shadow-[0_10px_30px_rgba(0,0,0,0.08)] scale-[1.02]"
              : "border-[#d4d4d4] hover:border-black"
          }`}
        >
          {/* TOP */}
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-[14px] border-2 border-dashed border-[#dcdcdc] bg-[#f7f7f7] flex items-center justify-center">
              <Building2 className="w-6 h-6 text-black" />
            </div>

            <div>
              <h2 className="text-[15px] font-black text-black leading-none">
                {member.name}
              </h2>

              <p className="text-[12px] mt-2 font-semibold text-black">
                {member.role}
              </p>
            </div>
          </div>

          {/* LOCATION */}
          <p className="mt-4 text-[11px] font-medium text-black leading-relaxed">
            California · Greater Los Angeles
          </p>

          {/* BUTTON */}
          {hasChildren && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                toggleNode(member.id);
              }}
              className="mt-4 h-10 w-full rounded-[12px] border-2 border-dashed border-[#dcdcdc] bg-[#fafafa] flex items-center justify-center gap-2 text-[12px] font-bold text-black hover:bg-[#f3f3f3] transition-all duration-300"
            >
              {expanded ? (
                <ChevronDown className="w-4 h-4" />
              ) : (
                <ChevronRight className="w-4 h-4" />
              )}

              {expanded ? "Hide Members" : "Show Members"}
            </button>
          )}
        </div>

        {/* CONNECTOR */}
        {hasChildren && expanded && (
          <>
            {/* VERTICAL DASHED LINE */}
            <div className="h-10 border-l-2 border-dashed border-[#cfcfcf]" />

            <div className="relative flex items-start justify-center gap-20">
              {/* HORIZONTAL DASHED LINE */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[70%] border-t-2 border-dashed border-[#cfcfcf]" />

              {member.children.map((child: any) => (
                <div key={child.id} className="flex flex-col items-center">
                  {/* CHILD VERTICAL DASHED */}
                  <div className="h-10 border-l-2 border-dashed border-[#cfcfcf]" />

                  {renderTree(child)}
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    );
  };

  return (
    <div className="flex min-h-screen bg-[#f5f5f5] overflow-hidden">
      <DashboardSidebar role="owner" />

      <main className="flex-1 p-5 overflow-hidden">
        <div className="h-full rounded-[34px]   overflow-hidden">
          <div className="grid grid-cols-[1fr_380px] h-screen overflow-hidden">
            {/* LEFT TREE */}
            {/* LEFT TREE */}
            <div className="p-8 overflow-y-auto h-screen scrollbar-thin scrollbar-thumb-[#bdbdbd] scrollbar-track-transparent">
              {/* SCROLLABLE HEADER */}

              {/* TREE SECTION */}
              <div className="rounded-[30px] border-2 border-dashed border-[#8f8f8f] bg-[#f5f5f5] min-h-[850px] flex justify-center items-start p-20 shadow-[0_8px_30px_rgba(0,0,0,0.06)] overflow-auto">
                {organizationData.members.map((member) => renderTree(member))}
              </div>
            </div>

            {/* RIGHT DETAILS */}
            {/* RIGHT DETAILS */}
            <div className="border-l border-[#ececec] bg-[#f7f7f7] p-6 h-screen sticky top-0 overflow-y-auto scrollbar-thin scrollbar-thumb-[#cfcfcf] scrollbar-track-transparent">
              <div className="rounded-[28px] border border-[#e7e7e7] bg-white p-5 shadow-sm min-h-max">
                {/* TOP */}
                <div className="flex items-start justify-between">
                  <div className="flex flex-col items-center w-full">
                    <h1 className="text-[28px] font-black text-black mb-5">
                      Member Profiles
                    </h1>
                    {/* PROFILE IMAGE */}
                    <div className="relative">
                      <div className="w-[88px] h-[88px] rounded-full border-[6px] border-[#f1f1f1] overflow-hidden bg-[#f5f5f5] flex items-center justify-center">
                        <User2 className="w-9 h-9 text-[#444]" />
                      </div>

                      {/* ONLINE DOT */}
                      <div className="absolute bottom-1 right-1 w-5 h-5 rounded-full bg-[#2ecc71] border-[3px] border-white" />
                    </div>

                    {/* NAME */}
                    <h2 className="mt-4 text-[24px] font-black text-[#222] leading-none">
                      {selectedMember.name}
                    </h2>

                    {/* STARS */}
                    <div className="mt-2 flex items-center gap-1">
                      <span className="text-[#facc15] text-[15px]">★</span>
                      <span className="text-[#facc15] text-[15px]">★</span>
                      <span className="text-[#facc15] text-[15px]">★</span>
                      <span className="text-[#facc15] text-[15px]">★</span>
                      <span className="text-[#d4d4d4] text-[15px]">★</span>

                      <span className="ml-2 text-[13px] font-semibold text-[#888]">
                        4.9/5
                      </span>

                      <div className="ml-2 px-2 py-1 rounded-[6px] bg-[#d1fae5] text-[#10b981] text-[11px] font-bold">
                        123
                      </div>
                    </div>

                    {/* NUMBER */}
                    <div className="mt-5 w-full rounded-[12px] bg-[#e7fff3] px-4 py-3 flex items-center justify-between">
                      <p className="text-[14px] font-bold text-[#222] tracking-[3px]">
                        544 • • • • •
                      </p>

                      <button className="text-[13px] font-bold text-[#10b981]">
                        Show number
                      </button>
                    </div>

                    {/* PROPERTIES */}
                    <p className="mt-4 text-[13px] font-semibold text-[#888]">
                      2 properties
                    </p>

                    {/* BUTTON */}
                    <button className="mt-5 w-full h-[52px] rounded-[14px] bg-[#10b981] text-white text-[15px] font-black shadow-[0_8px_20px_rgba(16,185,129,0.25)] hover:opacity-90 transition-all duration-300">
                      ✉ Contact Member
                    </button>

                    {/* FIND */}
                    <button className="mt-4 text-[13px] font-semibold text-[#888] hover:text-black transition-all duration-300">
                      ⌕ Find other Member
                    </button>
                  </div>
                </div>

                {/* ANALYTICS */}
                <div className="mt-10">
                  <div className="flex items-center gap-2">
                    <h3 className="text-[20px] font-black text-[#222]">
                      AnalyticsArea
                    </h3>

                    <div className="w-5 h-5 rounded-full border border-[#d4d4d4] flex items-center justify-center text-[11px] font-bold text-[#888]">
                      i
                    </div>
                  </div>

                  {/* SUBTITLE */}
                  <p className="mt-6 text-[13px] font-bold text-[#666]">
                    Short-Term Rent Occupancy
                  </p>

                  {/* CIRCLE */}
                  <div className="mt-5 flex items-center gap-6">
                    <div className="relative w-[110px] h-[110px] rounded-full bg-[conic-gradient(#22c55e_0%_64%,#f1f1f1_64%_100%)] flex items-center justify-center">
                      <div className="w-[82px] h-[82px] rounded-full bg-white flex items-center justify-center">
                        <h2 className="text-[30px] font-black text-[#222]">
                          64
                        </h2>
                      </div>
                    </div>

                    <div>
                      <h2 className="text-[34px] font-black text-[#222] leading-none">
                        $5,067
                      </h2>

                      <p className="mt-2 text-[13px] font-semibold text-[#888] leading-[1.5]">
                        Est. monthly profit
                      </p>
                    </div>
                  </div>

                  {/* GRAPH */}
                  <div className="mt-10">
                    <p className="text-[13px] font-bold text-[#666] mb-5">
                      Price History
                    </p>

                    <div className="relative flex items-end justify-between h-[150px] px-2">
                      {/* BAR 1 */}
                      <div className="flex flex-col items-center gap-3">
                        <div className="w-8 h-14 rounded-t-[8px] bg-[#ececec]" />
                        <p className="text-[11px] font-bold text-[#888]">
                          2017
                        </p>
                      </div>

                      {/* BAR 2 */}
                      <div className="flex flex-col items-center gap-3">
                        <div className="relative">
                          <div className="absolute -top-9 left-1/2 -translate-x-1/2 px-3 py-1 rounded-[8px] bg-[#222] text-white text-[11px] font-bold whitespace-nowrap">
                            $450,000
                          </div>

                          <div className="w-8 h-28 rounded-t-[8px] bg-[#10b981]" />
                        </div>

                        <p className="text-[11px] font-bold text-[#888]">
                          2018
                        </p>
                      </div>

                      {/* BAR 3 */}
                      <div className="flex flex-col items-center gap-3">
                        <div className="w-8 h-20 rounded-t-[8px] bg-[#ececec]" />
                        <p className="text-[11px] font-bold text-[#888]">
                          2019
                        </p>
                      </div>

                      {/* BAR 4 */}
                      <div className="flex flex-col items-center gap-3">
                        <div className="w-8 h-16 rounded-t-[8px] bg-[#ececec]" />
                        <p className="text-[11px] font-bold text-[#888]">
                          2020
                        </p>
                      </div>

                      {/* BAR 5 */}
                      <div className="flex flex-col items-center gap-3">
                        <div className="w-8 h-24 rounded-t-[8px] bg-[#ececec]" />
                        <p className="text-[11px] font-bold text-[#888]">
                          2021
                        </p>
                      </div>
                    </div>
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
