"use client";

import React from "react";
import Lottie from "lottie-react";
import { Menu, Video, Plus, Keyboard } from "lucide-react";
import meetingAnimation from "@/public/animations/2meeting.json";

export default function BookDemoPage() {
  return (
    <div className="min-h-screen bg-white flex">
      <div className="hidden lg:flex w-[240px] flex-col">
        <div className="h-20 px-7 flex items-center gap-3 border-b border-[#eef2f6]">
          <div className="w-11 h-11 rounded-2xl border border-[#eceff3] flex items-center justify-center">
            <Video className="w-5 h-5 text-orange-500" />
          </div>
          <div className="flex items-center gap-3">
            <img
              src="/logo.png"
              alt="LifeAim Logo"
              className="w-12 h-12 object-contain"
            />
            <div className="text-3xl font-extrabold text-black tracking-tight">
              LifeAim
            </div>
          </div>
        </div>

        <div className="p-5 space-y-2">
          <button className="w-full h-14 flex items-center gap-4 px-5">
            <Video className="w-5 h-5 text-orange-500" />
            <span className="text-[15px] font-medium text-orange-500">
              Meetings
            </span>
          </button>

          <button className="w-full h-14 rounded-2xl border border-transparent hover:border-[#eceff3] flex items-center gap-4 px-5 transition-all duration-300">
            <Keyboard className="w-5 h-5 text-[#111827]" />

            <span className="text-[15px] font-medium text-[#111827]">
              Calls
            </span>
          </button>
        </div>
      </div>

      <div className="flex-1 flex flex-col">
        <div className="h-20 border-b border-[#eef2f6] px-6 lg:px-10 flex items-center justify-between">
          <div />
          <div className="hidden md:flex items-center">
            <span className="text-[15px] font-medium text-[#111827]">
              6:27 PM
            </span>
          </div>
        </div>

        <div className="flex-1 flex items-center px-6 lg:px-14 py-10 -mt-10">
          <div className="w-full grid grid-cols-1 xl:grid-cols-[1fr_0.8fr] gap-14 items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#eceff3] px-4 py-2">
                <div className="w-2 h-2 rounded-full bg-orange-500" />
                <span className="text-[11px] uppercase tracking-[0.16em] font-medium text-[#111827]">
                  Secure Meetings
                </span>
              </div>

              <div className="mt-8">
                <h1 className="text-[52px] md:text-[74px] leading-[1] tracking-[-1px] font-[700] text-[#111827]">
                  Video calls
                  <br />
                  and meetings
                  <br />
                  for everyone
                </h1>
                <p className="text-[17px] text-gray-500 leading-relaxed mt-7 max-w-2xl">
                  Connect, collaborate and host professional demo meetings
                  anywhere using LifeAim Meet.
                </p>
              </div>

              <div className="flex flex-col md:flex-row gap-4 mt-12">
                <button className="group cursor-pointer  relative overflow-hidden h-15 px-8 rounded-[24px] border border-black bg-white">
                  <span className="absolute inset-0 overflow-hidden rounded-[24px]">
                    <span className="absolute top-[-140%] right-[-120%] h-[260%] w-[220%] rotate-[25deg] bg-orange-500 transition-all duration-700 ease-out group-hover:top-[-40%] group-hover:right-[-20%]" />
                  </span>
                  <span className="relative z-10 flex items-center text-[14px] font-semibold text-black transition-all duration-300 group-hover:text-white">
                    <Plus className="w-4 h-4 mr-2" />
                    New Meeting
                  </span>
                </button>

                <div className="flex items-center gap-3">
                  <div className="h-15 md:w-[330px] rounded-[24px] border border-black px-5 flex items-center gap-4">
                    <Keyboard className="w-5 h-5 text-black" />
                    <input
                      type="text"
                      placeholder="Enter a code or link"
                      className="flex-1 bg-transparent outline-none text-[14px] text-[#111827] placeholder:text-gray-500"
                    />
                  </div>

                  <button className="group cursor-pointer h-15 px-8 rounded-[24px] border border-black text-[14px] font-semibold text-[#111827] transition-all duration-300 overflow-hidden">
                    <span className="flex items-center gap-[4px]">
                      <span className="transition-all duration-500 group-hover:text-orange-500 group-hover:scale-[1.8]">
                        J
                      </span>
                      <span className="transition-all duration-500 delay-100 group-hover:text-orange-500 group-hover:scale-[1.8]">
                        o
                      </span>
                      <span className="transition-all duration-500 delay-200 group-hover:text-orange-500 group-hover:scale-[1.8]">
                        i
                      </span>
                      <span className="transition-all duration-500 delay-300 group-hover:text-orange-500 group-hover:scale-[1.8]">
                        n
                      </span>
                    </span>
                  </button>
                </div>
              </div>
            </div>

            <div className="flex justify-center">
              <div className="w-[420px] h-[420px] border border-[#eceff3] rounded-full flex items-center justify-center overflow-hidden">
                <Lottie
                  animationData={meetingAnimation}
                  loop={true}
                  className="w-[360px] h-[360px]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
