"use client";

import { DashboardSidebar } from "@/components/DashboardSidebar";
import React, { useState } from "react";
import Lottie from "lottie-react";
import royaltyAnimation from "@/public/animations/gold-medal.json";

export default function Page() {
  const royaltyData = [
    {
      username: "LA183474",
      royalty: "FAST-START-ROYALTY",
      remark: "FAST-START-ROYALTY ACHIEVED",
      percentage: "2%",
      doa: "15-05-2026",
    },
    {
      username: "LA183474",
      royalty: "ROYALTY-1",
      remark: "ROYALTY-1 ACHIEVED",
      percentage: "3%",
      doa: "15-05-2026",
    },
    {
      username: "LA100001",
      royalty: "ROYALTY-1",
      remark: "ROYALTY-1 ACHIEVED",
      percentage: "3%",
      doa: "16-05-2026",
    },
    {
      username: "LA100001",
      royalty: "FAST-START-ROYALTY",
      remark: "FAST-START-ROYALTY ACHIEVED",
      percentage: "2%",
      doa: "16-05-2026",
    },
  ];

  return (
    <div className="flex min-h-screen bg-[#f4f5f7]">
      <DashboardSidebar role="owner" />

      <div className="flex-1 overflow-hidden mt-5">
        <div className="p-4 md:p-6">
          {/* HEADER */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-[#111827]">
                Set Royalty
              </h1>

              <p className="text-sm text-gray-500 mt-1">
                Configure MLM royalty rewards and achievements
              </p>
            </div>
          </div>

          {/* FORM CARD */}
          <div className="bg-white border border-black/5 rounded-2xl overflow-hidden shadow-sm mb-6">
            <div className="grid grid-cols-1 xl:grid-cols-[0.9fr_1.1fr] gap-6 p-5">
              {/* LEFT */}
              <div className="rounded-2xl border-2 border-dashed border-black bg-transparent p-6 flex flex-col justify-between min-h-[260px] relative overflow-hidden">
                {/* TEXT CONTENT */}
                <div className="relative z-10">
                  <p className="text-sm text-black/60">MLM Royalty System</p>

                  <h2 className="text-3xl font-bold text-black mt-5 leading-tight">
                    Royalty
                    <br />
                    Management
                  </h2>
                </div>

                {/* FULL CARD LOTTIE */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <Lottie
                    animationData={royaltyAnimation}
                    loop={true}
                    className="w-full h-full scale-[1] ml-10 opacity-95"
                  />
                </div>

                {/* BADGE */}
                <div className="mt-8 relative z-10">
                  <div className="inline-flex items-center gap-2 rounded-full border-2 border-dashed border-black px-4 py-2 text-sm text-black font-medium backdrop-blur-sm bg-white/40">
                    ● Auto Reward Distribution
                  </div>
                </div>
              </div>

              {/* RIGHT */}
              <div className="flex flex-col gap-5">
                {/* USER ID */}
                <div>
                  <label className="text-sm font-medium text-[#111827] block mb-2">
                    Enter UserID
                  </label>

                  <input
                    placeholder="Enter UserID"
                    className="w-full h-11 rounded-xl border border-black/10 bg-white px-4 text-sm text-black placeholder:text-gray-500 outline-none focus:border-black"
                  />
                </div>

                {/* SELECT */}
                <div>
                  <label className="text-sm font-medium text-[#111827] block mb-2">
                    Royalty Type
                  </label>

                  <select className="w-full h-11 rounded-xl border border-black/10 bg-white px-4 text-sm text-black outline-none focus:border-black">
                    <option>---- Select ------</option>
                    <option>FAST-START-ROYALTY</option>
                    <option>ROYALTY-1</option>
                    <option>ROYALTY-2</option>
                    <option>ROYALTY-3</option>
                  </select>
                </div>

                {/* PERCENTAGE */}
                <div>
                  <label className="text-sm font-medium text-[#111827] block mb-2">
                    Percentage
                  </label>

                  <input
                    placeholder="Enter Royalty Percentage"
                    className="w-full h-11 rounded-xl border border-black/10 bg-white px-4 text-sm text-black placeholder:text-gray-500 outline-none focus:border-black"
                  />
                </div>

                {/* BUTTON */}
                <button className="h-11 rounded-xl bg-black text-white text-sm font-medium hover:opacity-90 transition-all">
                  Save Royalty
                </button>
              </div>
            </div>
          </div>

          {/* TABLE */}
          <div className="bg-white border border-black/5 rounded-2xl overflow-hidden shadow-sm">
            {/* TABLE TOP */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 p-5 border-b border-black/5">
              <div>
                <h2 className="text-xl font-semibold text-[#111827]">
                  Royalty Details
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  Active royalty rewards and MLM achievements
                </p>
              </div>

              <button className="h-10 px-5 rounded-xl bg-black text-white text-sm font-medium hover:opacity-90 transition-all">
                Export Data
              </button>
            </div>

            {/* TABLE HEADER */}
            <div className="hidden xl:grid grid-cols-[70px_1fr_1.5fr_2fr_1fr_1fr_140px] gap-4 px-6 py-4 bg-[#fafafa] border-b border-black/5 text-xs font-semibold uppercase tracking-wide text-gray-400">
              <div>No</div>
              <div>Username</div>
              <div>Royalty</div>
              <div>Remark</div>
              <div>Percentage</div>
              <div>DOA</div>
              <div>Action</div>
            </div>

            {/* ROWS */}
            <div className="divide-y divide-black/5">
              {royaltyData.map((item, index) => (
                <div
                  key={index}
                  className="px-4 md:px-6 py-5 hover:bg-[#fafafa] transition-all"
                >
                  {/* DESKTOP */}
                  <div className="hidden xl:grid grid-cols-[70px_1fr_1.5fr_2fr_1fr_1fr_140px] gap-4 items-center">
                    {/* NUMBER */}
                    <div>
                      <div className="w-10 h-10 rounded-lg border-2 border-dashed border-black text-black flex items-center justify-center text-sm font-semibold">
                        {index + 1}
                      </div>
                    </div>

                    {/* USERNAME */}
                    <div>
                      <p className="text-sm font-semibold text-[#111827]">
                        {item.username}
                      </p>

                      <p className="text-xs text-gray-500 mt-1">MLM User</p>
                    </div>

                    {/* ROYALTY */}
                    <div>
                      <div className="w-fit px-3 py-1 rounded-full border border-black/10 bg-[#fafafa] text-black text-xs font-medium">
                        {item.royalty}
                      </div>
                    </div>

                    {/* REMARK */}
                    <div>
                      <p className="text-sm text-gray-600 leading-6">
                        {item.remark}
                      </p>
                    </div>

                    {/* PERCENTAGE */}
                    <div>
                      <p className="text-sm font-semibold text-[#111827]">
                        {item.percentage}
                      </p>
                    </div>

                    {/* DATE */}
                    <div>
                      <p className="text-sm text-gray-600">{item.doa}</p>
                    </div>

                    {/* ACTION */}
                    <div className="flex items-center gap-2">
                      <button className="h-9 px-4 rounded-lg bg-black text-white text-sm font-medium hover:opacity-90 transition-all">
                        Delete
                      </button>

                      <button className="w-9 h-9 rounded-lg border border-black/10 bg-black text-white flex items-center justify-center text-sm hover:bg-black hover:text-white transition-all">
                        →
                      </button>
                    </div>
                  </div>

                  {/* MOBILE */}
                  <div className="xl:hidden">
                    <div className="flex flex-col gap-4">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <h3 className="text-sm font-semibold text-[#111827]">
                            {item.username}
                          </h3>

                          <p className="text-xs text-gray-500 mt-1">
                            {item.doa}
                          </p>
                        </div>

                        <div className="px-3 py-1 rounded-full border border-black/10 bg-[#fafafa] text-black text-xs font-medium">
                          {item.percentage}
                        </div>
                      </div>

                      <div className="w-fit px-3 py-1 rounded-full border border-black/10 bg-[#fafafa] text-black text-xs font-medium">
                        {item.royalty}
                      </div>

                      <p className="text-sm text-gray-600 leading-6">
                        {item.remark}
                      </p>

                      <div className="flex flex-col sm:flex-row gap-3">
                        <button className="h-10 px-4 rounded-lg bg-black text-white text-sm font-medium w-full sm:w-auto hover:opacity-90 transition-all">
                          Delete
                        </button>

                        <button className="h-10 px-4 rounded-lg border border-black/10 bg-white text-black text-sm font-medium w-full sm:w-auto hover:bg-black hover:text-white transition-all">
                          View Detail
                        </button>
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
