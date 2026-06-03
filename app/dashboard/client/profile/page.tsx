"use client";

import React, { useState } from "react";

import { DashboardSidebar } from "@/components/DashboardSidebar";

import {
  Heart,
  Instagram,
  Music2,
  Youtube,
  MessageCircle,
  Share2,
  User,
  Camera,
} from "lucide-react";

export default function ClientProfilePage() {
  const [profileImage, setProfileImage] = useState<string | null>(null);

  return (
    <div className="flex min-h-screen bg-white -ml-70">
      <DashboardSidebar role="client" />

      <main className="flex-1 overflow-auto px-8 py-8">
        {/* TOP */}
        <div className="mb-8">
          <h1 className="text-[40px] font-black tracking-tight text-[#111111]">
            Profile
          </h1>

          <p className="text-[14px] text-gray-400 mt-1">
            View all your profile details here.
          </p>
        </div>

        {/* MAIN GRID */}
        <div className="grid grid-cols-1 xl:grid-cols-[330px_1fr] gap-5">
          {/* LEFT CARD */}
          <div className="  bg-transparent p-7 ">
            {/* NAME */}
            <div className="text-center">
              <h2 className="text-[28px] font-black text-[#111111]">
                Ummar Farooq
              </h2>

              <p className="text-[13px] text-orange-500 mt-1">Premium User</p>
            </div>

            {/* IMAGE */}
            <div className="mt-10 flex justify-center">
              <div className="relative group">
                {/* GLOW */}
                <div className="absolute inset-0 rounded-full bg-orange-100 blur-3xl opacity-0 group-hover:opacity-100 transition-all duration-500" />

                {/* HIDDEN INPUT */}
                <input
                  type="file"
                  accept="image/*"
                  id="profile-upload"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];

                    if (file) {
                      setProfileImage(URL.createObjectURL(file));
                    }
                  }}
                />

                {/* OUTER BORDER */}
                <div className="relative p-[10px] rounded-full border border-[#e4e8ee] bg-white shadow-[0_20px_60px_rgba(0,0,0,0.06)]">
                  {/* INNER RING */}
                  <div className="p-[8px] rounded-full border border-[#edf1f5] bg-[#fafbfc]">
                    {/* IMAGE */}
                    <div className="relative w-[240px] h-[240px] rounded-full overflow-hidden bg-[#f5f7fb]">
                      {profileImage ? (
                        <img
                          src={profileImage}
                          alt="Profile"
                          className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center">
                          <div className="w-24 h-24 rounded-full border border-[#e5e7eb] bg-white flex items-center justify-center">
                            <User className="w-11 h-11 text-gray-300" />
                          </div>

                          <p className="text-[13px] text-gray-400 mt-5 font-medium">
                            Upload Profile Photo
                          </p>
                        </div>
                      )}

                      {/* OVERLAY */}
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-500" />
                    </div>
                  </div>
                </div>

                {/* UPLOAD BUTTON */}
                <label
                  htmlFor="profile-upload"
                  className="absolute bottom-5 right-5 group/upload"
                >
                  <div className="relative overflow-hidden w-16 h-16 rounded-full border border-[#111827] bg-[#111827] text-white flex items-center justify-center shadow-[0_10px_30px_rgba(0,0,0,0.2)] cursor-pointer transition-all duration-500 hover:scale-105">
                    {/* ORANGE FILL */}
                    <span className="absolute inset-0 overflow-hidden rounded-full">
                      <span className="absolute left-[-130%] top-0 h-[260%] w-[220%] rotate-[20deg] bg-orange-500 transition-all duration-700 ease-out group-hover/upload:left-[-10%]" />
                    </span>

                    {/* ICON */}
                    <Camera className="relative z-10 w-5 h-5" />
                  </div>
                </label>
              </div>
            </div>
          </div>

          {/* RIGHT CARD */}
          <div className="rounded-[28px] border border-gray-200 bg-white p-8 shadow-sm relative">
            {/* ACTIVE DOT */}
            <div className="absolute top-6 right-6 w-3 h-3 rounded-full bg-green-500 shadow-[0_0_15px_rgba(34,197,94,0.5)]" />

            <h2 className="text-[20px] font-bold text-[#111111] mb-8">
              Bio & other details
            </h2>

            {/* GRID */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-y-8 gap-x-10">
              {[
                {
                  title: "Member ID",
                  value: "LA147344",
                },

                {
                  title: "Account Type",
                  value: "Premium Business Member",
                },

                {
                  title: "Referral Network",
                  value: "320 Active Members",
                },

                {
                  title: "Business Category",
                  value: "MLM & Wellness Network",
                },

                {
                  title: "Wallet Status",
                  value: "Active & Verified",
                },

                {
                  title: "Joining Date",
                  value: "15 May 2026",
                },

                {
                  title: "City or Region",
                  value: "Tirupathi, Andhra Pradesh",
                },
              ].map((item, index) => (
                <div key={index} className="border-b border-gray-100 pb-4">
                  <p className="text-[12px] text-gray-400 mb-2">{item.title}</p>

                  <h3 className="text-[15px] font-semibold text-[#111111]">
                    {item.value}
                  </h3>
                </div>
              ))}

              {/* AVAILABILITY */}
              <div className="border-b border-gray-100 pb-4">
                <p className="text-[12px] text-gray-400 mb-2">Availability</p>

                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-50 border border-green-100">
                  <div className="w-2 h-2 rounded-full bg-green-500" />

                  <span className="text-[13px] text-green-600 font-medium">
                    Available for collaboration
                  </span>
                </div>
              </div>

              {/* BADGES */}
              <div className="border-b border-gray-100 pb-4">
                <p className="text-[12px] text-gray-400 mb-2">Badges</p>

                <span className="text-[14px] text-sky-500 font-medium">
                  Top Collaborator
                </span>
              </div>

              {/* TAGS */}
              <div className="border-b border-gray-100 pb-4">
                <p className="text-[12px] text-gray-400 mb-2">Tags</p>

                <span className="text-[14px] text-[#111111]">
                  #Drill, #Melancholic, #Rap-US
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* SOCIAL MEDIA */}
        <div className="mt-5 rounded-[28px] border border-gray-200 bg-white p-7 shadow-sm">
          <h2 className="text-[18px] font-bold text-[#111111] mb-6">
            Social Media
          </h2>

          <div className="flex items-center gap-4">
            {[
              {
                icon: Youtube,
                color: "hover:text-red-500",
              },
              {
                icon: Instagram,
                color: "hover:text-pink-500",
              },
              {
                icon: Music2,
                color: "hover:text-black",
              },
            ].map((item, index) => (
              <button
                key={index}
                className={`w-12 h-12 rounded-full border border-gray-200 bg-[#fafafa] flex items-center justify-center text-gray-500 ${item.color} transition-all duration-300 hover:scale-110`}
              >
                <item.icon className="w-5 h-5" />
              </button>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
