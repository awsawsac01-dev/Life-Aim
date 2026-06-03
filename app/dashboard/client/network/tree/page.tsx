"use client";

import React, { useState } from "react";

import {
  ChevronDown,
  ChevronRight,
  Crown,
  Network,
  Sparkles,
  Users,
} from "lucide-react";

import { DashboardSidebar } from "@/components/DashboardSidebar";

const treeData = {
  id: "LA147344",
  role: "Root Leader",
  members: "320 Members",
  children: [
    {
      id: "LA100001",
      role: "Level 1 Sponsor",
      members: "120 Members",
      children: [
        {
          id: "LA100021",
          role: "Level 2",
          members: "40 Members",
          children: [
            {
              id: "LA100091",
              role: "Level 3",
              members: "15 Members",
              children: [],
            },

            {
              id: "LA100092",
              role: "Level 3",
              members: "12 Members",
              children: [],
            },
          ],
        },

        {
          id: "LA100022",
          role: "Level 2",
          members: "28 Members",
          children: [],
        },
      ],
    },

    {
      id: "LA100002",
      role: "Level 1 Sponsor",
      members: "98 Members",
      children: [
        {
          id: "LA100045",
          role: "Level 2",
          members: "22 Members",
          children: [
            {
              id: "LA100111",
              role: "Level 3",
              members: "10 Members",
              children: [],
            },
          ],
        },

        {
          id: "LA100046",
          role: "Level 2",
          members: "19 Members",
          children: [],
        },
      ],
    },
  ],
};

function TreeNode({ node, level = 0 }: { node: any; level?: number }) {
  const [open, setOpen] = useState(true);

  const hasChildren = node.children && node.children.length > 0;

  return (
    <div className="relative flex flex-col items-center">
      {/* NODE */}
      <div className="relative group">
        {/* CONNECTOR */}
        {level !== 0 && (
          <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-[2px] h-10 bg-[#d8dee6]" />
        )}

        {/* GLOW */}
        <div className="absolute inset-0 rounded-[34px] bg-orange-500/10 blur-2xl opacity-0 group-hover:opacity-100 transition-all duration-500" />

        {/* CARD */}
        <div
          onClick={() => hasChildren && setOpen(!open)}
          className={`relative z-10 ${
            level === 0
              ? "w-[290px] bg-[#111827] border-[#111827] text-white"
              : "w-[240px] bg-white border-[#e7ebf0] text-black"
          } rounded-[34px] border px-6 py-6 shadow-[0_20px_60px_rgba(15,23,42,0.06)] transition-all duration-500 hover:-translate-y-1 cursor-pointer`}
        >
          {/* TOP */}
          <div className="flex items-start justify-between">
            {/* LEFT */}
            <div>
              <p
                className={`text-[11px] uppercase tracking-[0.2em] ${
                  level === 0 ? "text-white/50" : "text-gray-400"
                }`}
              >
                {node.role}
              </p>

              <h2 className="text-[28px] font-[700] tracking-[-1px] mt-4">
                {node.id}
              </h2>
            </div>

            {/* ICON */}
            <div
              className={`w-13 h-13 rounded-[18px] flex items-center justify-center ${
                level === 0 ? "bg-orange-500" : "bg-orange-50"
              }`}
            >
              {level === 0 ? (
                <Crown className="w-6 h-6 text-white" />
              ) : level === 1 ? (
                <Users className="w-6 h-6 text-orange-500" />
              ) : (
                <Sparkles className="w-6 h-6 text-orange-500" />
              )}
            </div>
          </div>

          {/* FOOTER */}
          <div
            className={`mt-6 pt-5 border-t flex items-center justify-between ${
              level === 0 ? "border-white/10" : "border-[#eef2f6]"
            }`}
          >
            <span
              className={`text-[12px] ${
                level === 0 ? "text-white/50" : "text-gray-500"
              }`}
            >
              {node.members}
            </span>

            {hasChildren && (
              <div className="flex items-center gap-2 text-orange-500 text-[13px] font-medium">
                {open ? "Collapse" : "Expand"}

                {open ? (
                  <ChevronDown className="w-4 h-4" />
                ) : (
                  <ChevronRight className="w-4 h-4" />
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* CHILDREN */}
      {hasChildren && open && (
        <>
          {/* VERTICAL LINE */}
          <div className="w-[2px] h-16 bg-[#d8dee6]" />

          {/* HORIZONTAL */}
          <div className="relative h-[2px] bg-[#d8dee6] rounded-full w-full max-w-[900px]">
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-white border border-[#d8dee6]" />

            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-white border border-[#d8dee6]" />
          </div>

          {/* CHILD GRID */}
          <div className="flex items-start justify-center gap-20 mt-10">
            {node.children.map((child: any, idx: number) => (
              <TreeNode key={idx} node={child} level={level + 1} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default function GenealogyTreePage() {
  return (
    <div className="flex min-h-screen bg-[#f5f7fb] overflow-hidden -ml-70">
      <DashboardSidebar role="client" />

      <main className="flex-1 overflow-auto">
        <div className="max-w-[1800px] mx-auto px-6 lg:px-8 py-8">
          {/* HERO */}
          <div className="overflow-hidden">
            {/* HEADER */}
            <div className="px-10 py-8 border-b border-[#eef2f6]">
              <div className="flex items-center justify-between flex-wrap gap-6">
                {/* LEFT */}
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#e7ebf0] px-4 py-2">
                    <Network className="w-4 h-4 text-orange-500" />

                    <span className="text-[11px] uppercase tracking-[0.2em] font-medium text-[#111827]">
                      Dynamic Tree View
                    </span>
                  </div>

                  <h1 className="text-[60px] md:text-[64px] font-[700] text-[#111827] mt-7">
                    Tree
                  </h1>

                  <p className="text-[14px] text-gray-500 leading-relaxed mt-6 max-w-2xl">
                    Click on any member node to expand or collapse their
                    referral hierarchy and explore deeper network levels.
                  </p>
                </div>

                {/* RIGHT */}
                <div className="flex gap-4">
                  {/* CARD */}
                  <div className="rounded-[28px] border border-[#eef2f6] bg-[#fafbfc] px-7 py-6 min-w-[180px]">
                    <p className="text-[11px] uppercase tracking-[0.18em] text-gray-400">
                      Total Network
                    </p>

                    <h3 className="text-[44px] leading-none tracking-[-2px] font-[700] text-black mt-5">
                      320
                    </h3>
                  </div>

                  {/* CARD */}
                  <div className="rounded-[28px] border border-[#eef2f6] bg-[#fafbfc] px-7 py-6 min-w-[180px]">
                    <p className="text-[11px] uppercase tracking-[0.18em] text-gray-400">
                      Active Nodes
                    </p>

                    <h3 className="text-[44px] leading-none tracking-[-2px] font-[700] text-orange-500 mt-5">
                      280
                    </h3>
                  </div>
                </div>
              </div>
            </div>

            {/* TREE AREA */}
            <div className="overflow-auto">
              <div className="min-w-[1700px] p-14 flex justify-center">
                <TreeNode node={treeData} />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
