"use client";

import Lottie from "lottie-react";
import { DashboardSidebar } from "@/components/DashboardSidebar";
import popupAnimation from "@/public/animations/web-design-layout.json";
export default function Page() {
  const popupImages = [
    {
      title: "New Joining Banner",
      date: "14 Feb 2026",
      image:
        "https://images.unsplash.com/photo-1556740749-887f6717d7e4?q=80&w=1200&auto=format&fit=crop",
    },
    {
      title: "Royalty Offer",
      date: "17 Feb 2026",
      image:
        "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?q=80&w=1200&auto=format&fit=crop",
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
                Set Pop Up
              </h1>

              <p className="text-sm text-gray-500 mt-1">
                Manage homepage popup banners and promotional images
              </p>
            </div>
          </div>

          {/* TOP CARD */}
          <div className="bg-white border border-black/5 rounded-2xl overflow-hidden shadow-sm mb-6">
            <div className="grid grid-cols-1 xl:grid-cols-[0.9fr_1.1fr] gap-6 p-5">
              {/* LEFT */}
              <div className="rounded-2xl border-2 border-dashed border-black bg-transparent p-6 flex flex-col justify-between min-h-[280px] relative overflow-hidden">
                {/* TEXT CONTENT */}
                <div className="relative z-10">
                  <p className="text-sm text-black/60">MLM Popup Management</p>

                  <h2 className="text-3xl font-bold text-black mt-5 leading-tight">
                    Home
                    <br />
                    Popup Banner
                  </h2>
                </div>

                {/* FULL CARD LOTTIE */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <Lottie
                    animationData={popupAnimation}
                    loop={true}
                    className="w-full h-full scale-[1] opacity-95"
                  />
                </div>

                {/* BADGE */}
                <div className="mt-8 relative z-10">
                  <div className="inline-flex items-center gap-2 rounded-full border-2 border-dashed border-black px-4 py-2 text-sm text-black font-medium backdrop-blur-sm bg-white/40">
                    ● Homepage Promotions
                  </div>
                </div>
              </div>
              {/* RIGHT */}
              <div className="flex flex-col gap-5">
                {/* TITLE */}
                <div>
                  <label className="text-sm font-medium text-[#111827] block mb-2">
                    Image Title
                  </label>

                  <input
                    placeholder="Enter Image Title"
                    className="w-full h-11 rounded-xl border border-black/10 bg-white px-4 text-sm text-black placeholder:text-gray-500 outline-none focus:border-black"
                  />
                </div>

                {/* UPLOAD */}
                <div>
                  <label className="text-sm font-medium text-[#111827] block mb-2">
                    Upload Image
                  </label>

                  <div className="rounded-2xl border-2 border-dashed border-black p-6 bg-transparent">
                    <div className="flex flex-col items-center justify-center text-center">
                      <div className="w-12 h-12 rounded-xl border-2 border-dashed border-black flex items-center justify-center text-black text-xl">
                        ↑
                      </div>

                      <p className="text-sm font-semibold text-black mt-4">
                        Upload Popup Image
                      </p>

                      <p className="text-xs text-gray-500 mt-2">
                        PNG, JPG and WEBP supported
                      </p>

                      <input
                        type="file"
                        className="mt-5 block w-full text-sm text-gray-500
                        file:mr-4 file:py-2 file:px-4
                        file:rounded-lg file:border-0
                        file:bg-black file:text-white
                        file:text-sm file:font-medium hover:file:opacity-90"
                      />
                    </div>
                  </div>
                </div>

                {/* PREVIEW */}
                <div className="rounded-2xl border border-black/10 p-4 flex items-center gap-4 bg-[#fafafa]">
                  <img
                    src="https://images.unsplash.com/photo-1556740749-887f6717d7e4?q=80&w=1200&auto=format&fit=crop"
                    className="w-24 h-20 rounded-xl object-cover"
                    alt=""
                  />

                  <div>
                    <p className="text-sm font-semibold text-black">
                      Popup Preview
                    </p>

                    <p className="text-xs text-gray-500 mt-1">
                      Uploaded banner preview
                    </p>
                  </div>
                </div>

                {/* BUTTON */}
                <button className="h-11 rounded-xl bg-black text-white text-sm font-medium hover:opacity-90 transition-all">
                  Submit Popup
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
                  Popup Image Details
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  Uploaded homepage banners and popup promotions
                </p>
              </div>

              <button className="h-10 px-5 rounded-xl bg-black text-white text-sm font-medium hover:opacity-90 transition-all">
                Add Banner
              </button>
            </div>

            {/* TABLE HEADER */}
            <div className="hidden xl:grid grid-cols-[70px_1.5fr_1fr_1fr_140px] gap-4 px-6 py-4 bg-[#fafafa] border-b border-black/5 text-xs font-semibold uppercase tracking-wide text-gray-400">
              <div>No</div>
              <div>Banner</div>
              <div>Date</div>
              <div>Title</div>
              <div>Action</div>
            </div>

            {/* ROWS */}
            <div className="divide-y divide-black/5">
              {popupImages.map((item, index) => (
                <div
                  key={index}
                  className="px-4 md:px-6 py-5 hover:bg-[#fafafa] transition-all"
                >
                  {/* DESKTOP */}
                  <div className="hidden xl:grid grid-cols-[70px_1.5fr_1fr_1fr_140px] gap-4 items-center">
                    {/* NUMBER */}
                    <div>
                      <div className="w-10 h-10 rounded-lg border-2 border-dashed text-black border-black flex items-center justify-center text-sm font-semibold">
                        {index + 1}
                      </div>
                    </div>

                    {/* IMAGE */}
                    <div>
                      <img
                        src={item.image}
                        className="w-[220px] h-[130px] rounded-2xl object-cover border border-black/10"
                        alt=""
                      />
                    </div>

                    {/* DATE */}
                    <div>
                      <p className="text-sm text-gray-600">{item.date}</p>
                    </div>

                    {/* TITLE */}
                    <div>
                      <h3 className="text-sm font-semibold text-[#111827]">
                        {item.title}
                      </h3>

                      <p className="text-xs text-gray-500 mt-1">
                        Popup Promotion
                      </p>
                    </div>

                    {/* ACTION */}
                    <div className="flex items-center gap-2">
                      <button className="h-9 px-4 rounded-lg bg-black text-white text-sm font-medium hover:opacity-90 transition-all">
                        Remove
                      </button>

                      <button className="w-9 h-9 rounded-lg border border-black/10 bg-black text-white flex items-center justify-center text-sm hover:bg-black hover:text-white transition-all">
                        →
                      </button>
                    </div>
                  </div>

                  {/* MOBILE */}
                  <div className="xl:hidden">
                    <div className="flex flex-col gap-5">
                      <img
                        src={item.image}
                        className="w-full h-[220px] rounded-2xl object-cover border border-black/10"
                        alt=""
                      />

                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                        <div>
                          <h3 className="text-sm font-semibold text-[#111827]">
                            {item.title}
                          </h3>

                          <p className="text-xs text-gray-500 mt-1">
                            {item.date}
                          </p>
                        </div>

                        <button className="h-10 px-4 rounded-lg bg-black text-white text-sm font-medium w-full sm:w-auto hover:opacity-90 transition-all">
                          Remove Banner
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
