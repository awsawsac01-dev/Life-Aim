"use client";

import React from "react";
import { DashboardSidebar } from "@/components/DashboardSidebar";
import {
  Users,
  TrendingUp,
  Crown,
  ArrowUpRight,
  Search,
  Sparkles,
  Activity,
  Wallet,
  ShieldCheck,
  ChevronRight,
  Star,
} from "lucide-react";

export default function NetworkPage() {
  const members = [
    {
      name: "Rahul Sharma",
      role: "Silver Leader",
      referrals: 24,
      earnings: "₹18,400",
      growth: "+12%",
      image:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=800",
    },

    {
      name: "Priya Verma",
      role: "Gold Leader",
      referrals: 38,
      earnings: "₹32,800",
      growth: "+18%",
      image:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=800",
    },

    {
      name: "Amit Kumar",
      role: "Team Builder",
      referrals: 17,
      earnings: "₹12,200",
      growth: "+9%",
      image:
        "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=800",
    },

    {
      name: "Sneha Patel",
      role: "Royal Leader",
      referrals: 52,
      earnings: "₹48,600",
      growth: "+24%",
      image:
        "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?q=80&w=800",
    },
  ];

  return (
    <div className="flex min-h-screen bg-[#f5f7fb] -ml-70">
      <DashboardSidebar role="client" />

      <main className="flex-1 overflow-auto">
        <div className="max-w-[1600px] mx-auto px-7 py-7">
          {/* TOP SECTION */}
          <div className="grid grid-cols-1 2xl:grid-cols-[1.2fr_0.8fr] gap-6 mb-7">
            {/* LEFT HERO */}
            <div className="relative overflow-hidden rounded-[42px] bg-white border border-gray-200 p-9">
              {/* Glow */}
              <div className="absolute top-0 right-0 w-[260px] h-[260px] bg-orange-100 blur-3xl opacity-70 rounded-full" />

              {/* Grid */}
              <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#111_1px,transparent_1px),linear-gradient(to_bottom,#111_1px,transparent_1px)] bg-[size:40px_40px]" />

              <div className="relative">
                {/* Badges */}
                <div className="flex flex-wrap items-center gap-3">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#fff4ec] text-orange-500 text-[12px] font-semibold">
                    <Sparkles className="w-4 h-4" />
                    Premium Network
                  </div>

                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#eefbf3] text-green-600 text-[12px] font-semibold">
                    <TrendingUp className="w-4 h-4" />
                    +18% Growth
                  </div>

                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#eef4ff] text-blue-600 text-[12px] font-semibold">
                    <ShieldCheck className="w-4 h-4" />
                    Verified Leaders
                  </div>
                </div>

                {/* Heading */}
                <div className="mt-9">
                  <h1 className="text-[92px] leading-[0.82] tracking-[-7px] font-semibold text-[#111111]">
                    Team
                    <br />
                    Network
                  </h1>

                  <p className="text-[17px] text-gray-500 leading-relaxed mt-8 max-w-2xl">
                    Build stronger connections, monitor referral growth and
                    manage high-performing business leaders with advanced team
                    analytics.
                  </p>
                </div>

                {/* Bottom */}
                <div className="flex flex-wrap items-center gap-4 mt-11">
                  <button className="group h-[58px] px-8 rounded-2xl bg-[#111111] hover:bg-orange-500 text-white text-[14px] font-medium transition-all duration-300 cursor-pointer flex items-center gap-3">
                    Add Referral
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </button>

                  <button className="h-[58px] px-8 rounded-2xl border border-gray-200 bg-white hover:border-orange-300 hover:text-orange-500 text-[#111111] text-[14px] font-medium transition-all duration-300 cursor-pointer">
                    View Analytics
                  </button>
                </div>
              </div>
            </div>

            {/* RIGHT PANEL */}
            <div className="grid grid-cols-2 gap-5">
              {/* Members */}
              <div className="rounded-[34px] bg-white border border-gray-200 p-7">
                {/* Icon */}
                <div className="w-14 h-14 rounded-2xl bg-[#fff4ec] flex items-center justify-center">
                  <Users className="w-7 h-7 text-orange-500" />
                </div>

                {/* Value */}
                <h2 className="text-[52px] leading-none font-semibold tracking-[-3px] mt-10 text-[#111111]">
                  248
                </h2>

                {/* Label */}
                <p className="text-[14px] text-gray-500 mt-3">Active Members</p>

                {/* Progress */}
                <div className="w-full h-[7px] rounded-full bg-gray-100 overflow-hidden mt-8">
                  <div className="w-[82%] h-full rounded-full bg-orange-500" />
                </div>
              </div>

              {/* Revenue */}
              <div className="rounded-[34px] bg-white border border-gray-200 p-7">
                <div className="w-14 h-14 rounded-2xl bg-[#eefbf3] flex items-center justify-center">
                  <Wallet className="w-7 h-7 text-green-500" />
                </div>

                <h2 className="text-[52px] leading-none font-semibold tracking-[-3px] mt-10 text-[#111111]">
                  ₹4.2L
                </h2>

                <p className="text-[14px] text-gray-500 mt-3">Team Revenue</p>

                <div className="w-full h-[7px] rounded-full bg-gray-100 overflow-hidden mt-8">
                  <div className="w-[74%] h-full rounded-full bg-green-500" />
                </div>
              </div>

              {/* Activity */}
              <div className="col-span-2 rounded-[34px] border border-gray-200 bg-white p-7">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-5">
                    <div className="w-16 h-16 rounded-3xl bg-[#fff4ec] flex items-center justify-center">
                      <Activity className="w-8 h-8 text-orange-500" />
                    </div>

                    <div>
                      <h3 className="text-[28px] tracking-[-1px] font-semibold text-[#111111]">
                        Network Activity
                      </h3>

                      <p className="text-[14px] text-gray-500 mt-2">
                        Real-time referral growth performance
                      </p>
                    </div>
                  </div>

                  <div className="text-right">
                    <h3 className="text-[42px] tracking-[-2px] font-semibold text-[#111111]">
                      +24%
                    </h3>

                    <p className="text-[13px] text-green-500 font-medium mt-1">
                      This month
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* MEMBERS SECTION */}
          <div className="rounded-[40px] border border-gray-200 bg-white overflow-hidden">
            {/* Header */}
            <div className="px-8 py-7 border-b border-gray-100 flex flex-col xl:flex-row xl:items-center xl:justify-between gap-5">
              <div>
                <h2 className="text-[34px] tracking-[-1px] font-semibold text-[#111111]">
                  Top Team Leaders
                </h2>

                <p className="text-[14px] text-gray-500 mt-2">
                  High-performing members from your referral network
                </p>
              </div>

              {/* Search */}
              <div className="relative w-full xl:w-[340px]">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />

                <input
                  type="text"
                  placeholder="Search members..."
                  className="w-full h-12 rounded-2xl border border-black bg-white pl-11 pr-4 text-[14px] text-black placeholder:text-gray-400 outline-none focus:border-orange-500 transition-all"
                />
              </div>
            </div>

            {/* Members */}
            <div className="p-7 grid grid-cols-1 xl:grid-cols-2 gap-6">
              {members.map((item, idx) => (
                <div
                  key={idx}
                  className="group relative overflow-hidden rounded-[34px] border border-gray-200 bg-[#fcfcfc] hover:bg-white hover:border-orange-200 transition-all duration-300"
                >
                  {/* Glow */}
                  <div className="absolute top-0 right-0 w-[160px] h-[160px] bg-orange-100/50 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500" />

                  <div className="relative p-6">
                    {/* Top */}
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-5">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-20 h-20 rounded-[26px] object-cover border border-gray-200"
                        />

                        <div>
                          <div className="flex items-center gap-3 flex-wrap">
                            <h3 className="text-[26px] tracking-[-1px] font-semibold text-[#111111]">
                              {item.name}
                            </h3>

                            <div className="px-3 py-1 rounded-full bg-[#fff4ec] text-orange-500 text-[11px] font-semibold">
                              {item.role}
                            </div>
                          </div>

                          <p className="text-[14px] text-gray-500 mt-3 max-w-md leading-relaxed">
                            Managing premium referral teams with exceptional
                            network performance and growth.
                          </p>
                        </div>
                      </div>

                      <button className="w-12 h-12 rounded-2xl border border-gray-200 bg-white hover:border-orange-300 hover:text-orange-500 flex items-center justify-center transition-all duration-300 cursor-pointer">
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </div>

                    {/* Bottom */}
                    <div className="grid grid-cols-3 gap-4 mt-7">
                      {/* Referrals */}
                      <div className="rounded-[24px] bg-white border border-gray-100 p-5">
                        <p className="text-[11px] text-gray-400">Referrals</p>

                        <h3 className="text-[30px] tracking-[-1px] font-semibold text-[#111111] mt-3">
                          {item.referrals}
                        </h3>
                      </div>

                      {/* Earnings */}
                      <div className="rounded-[24px] bg-white border border-gray-100 p-5">
                        <p className="text-[11px] text-gray-400">Earnings</p>

                        <h3 className="text-[22px] tracking-[-1px] font-semibold text-[#111111] mt-4">
                          {item.earnings}
                        </h3>
                      </div>

                      {/* Growth */}
                      <div className="rounded-[24px] bg-[#eefbf3] border border-green-100 p-5">
                        <div className="flex items-center justify-between">
                          <Star className="w-4 h-4 text-green-500" />

                          <span className="text-[11px] font-medium text-green-600">
                            Growth
                          </span>
                        </div>

                        <h3 className="text-[30px] tracking-[-1px] font-semibold text-green-600 mt-4">
                          {item.growth}
                        </h3>
                      </div>
                    </div>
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
