"use client";

import { DashboardSidebar } from "@/components/DashboardSidebar";
import React, { useState } from "react";
import Lottie from "lottie-react";

import paymentAnimation from "@/public/animations/corona-virus.json";
export default function Page() {
  const paymentModes = [
    {
      mode: "UPI",
      bank: "YBL Payments",
      branch: "Hyderabad",
      account: "XXXX XXXX 2401",
      holder: "Life Aim Multi Trade",
      ifsc: "YBL0000234",
      id: "9110793183@ybl",
      qr: "https://api.qrserver.com/v1/create-qr-code/?size=120x120&data=9110793183@ybl",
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
                Company QR
              </h1>

              <p className="text-sm text-gray-500 mt-1">
                Manage company payment methods and QR details
              </p>
            </div>

            <div className="w-11 h-11 rounded-full overflow-hidden border border-black/10 ">
              {/* <img
                src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                className="w-full h-full object-cover"
                alt=""
              /> */}
            </div>
          </div>

          {/* TOP CARD */}
          <div className="bg-white border border-black/5 rounded-2xl overflow-hidden shadow-sm mb-6">
            <div className="grid grid-cols-1 xl:grid-cols-[0.9fr_1.1fr] gap-6 p-5">
              {/* LEFT */}
              <div className="rounded-2xl border-2 border-dashed border-black bg-transparent p-6 flex flex-col justify-between min-h-[260px] relative overflow-hidden">
                {/* TEXT CONTENT */}
                <div className="relative z-10">
                  <p className="text-sm text-black/60"> Payment QR Setup</p>

                  <h2 className="text-3xl font-bold text-black mt-5 leading-tight"></h2>
                </div>

                {/* FULL CARD LOTTIE */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <Lottie
                    animationData={paymentAnimation}
                    loop={true}
                    className="w-full h-full scale-[1.35] opacity-95"
                  />
                </div>

                {/* BADGE */}
                <div className="mt-8 relative z-10">
                  <div className="inline-flex items-center gap-2 rounded-full border-2 border-dashed border-black px-4 py-2 text-sm text-black font-medium backdrop-blur-sm bg-white/40">
                    ● Secure Transactions
                  </div>
                </div>
              </div>
              {/* RIGHT */}
              <div className="flex flex-col gap-5">
                {/* SELECT */}
                <div>
                  <label className="text-sm font-medium text-[#111827] block mb-2">
                    Payment Mode
                  </label>

                  <select className="w-full h-11 rounded-xl border border-black/10 bg-white px-4 text-sm text-black outline-none focus:border-black">
                    <option>---- Select ----</option>
                    <option>UPI</option>
                    <option>Bank Transfer</option>
                    <option>PhonePe</option>
                    <option>Google Pay</option>
                    <option>Paytm</option>
                  </select>
                </div>

                {/* INPUT */}
                <div>
                  <label className="text-sm font-medium text-[#111827] block mb-2">
                    UPI / Account ID
                  </label>

                  <input
                    placeholder="Enter payment id"
                    className="w-full h-11 rounded-xl border border-black/10 bg-white px-4 text-sm text-black placeholder:text-gray-500 outline-none focus:border-black"
                  />
                </div>

                {/* QR */}
                <div>
                  <label className="text-sm font-medium text-[#111827] block mb-2">
                    Upload QR Image
                  </label>

                  <div className="w-full rounded-2xl border-2 border-dashed border-black p-6 flex flex-col items-center justify-center text-center bg-transparent">
                    <div className="w-12 h-12 rounded-xl border-2 border-dashed border-black flex items-center justify-center text-black text-xl">
                      ↑
                    </div>

                    <p className="text-sm font-semibold text-black mt-4">
                      Upload QR Code
                    </p>

                    <p className="text-xs text-gray-500 mt-2">
                      PNG, JPG or SVG supported
                    </p>
                  </div>
                </div>

                {/* BUTTON */}
                <button className="h-11 rounded-xl bg-black text-white text-sm font-medium hover:opacity-90 transition-all">
                  Save Payment Mode
                </button>
              </div>
            </div>
          </div>

          {/* TABLE */}
          <div className="bg-white border border-black/5 rounded-2xl overflow-hidden shadow-sm">
            {/* HEADER */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 p-5 border-b border-black/5">
              <div>
                <h2 className="text-xl font-semibold text-[#111827]">
                  Payment Mode Details
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  Company payment methods and QR management
                </p>
              </div>

              <button className="h-10 px-5 rounded-xl bg-black text-white text-sm font-medium hover:opacity-90 transition-all">
                Add Payment
              </button>
            </div>

            {/* TABLE HEAD */}
            <div className="hidden xl:grid grid-cols-[70px_1fr_1fr_1fr_1fr_1fr_1fr_1fr_150px] gap-4 px-6 py-4 bg-[#fafafa] border-b border-black/5 text-xs font-semibold uppercase tracking-wide text-gray-400">
              <div>No</div>
              <div>Mode</div>
              <div>Bank</div>
              <div>Branch</div>
              <div>Account</div>
              <div>Holder</div>
              <div>IFSC</div>
              <div>ID</div>
              <div>Action</div>
            </div>

            {/* ROWS */}
            <div className="divide-y divide-black/5">
              {paymentModes.map((item, index) => (
                <div
                  key={index}
                  className="px-4 md:px-6 py-5 hover:bg-[#fafafa] transition-all"
                >
                  {/* DESKTOP */}
                  <div className="hidden xl:grid grid-cols-[70px_1fr_1fr_1fr_1fr_1fr_1fr_1fr_150px] gap-4 items-center">
                    {/* NUMBER */}
                    <div>
                      <div className="w-10 h-10 rounded-lg border-2 border-dashed border-black flex text-black items-center justify-center text-sm font-semibold">
                        {index + 1}
                      </div>
                    </div>

                    <div className="text-sm font-semibold text-[#111827]">
                      {item.mode}
                    </div>

                    <div className="text-sm text-[#111827]">{item.bank}</div>

                    <div className="text-sm text-gray-600">{item.branch}</div>

                    <div className="text-sm text-gray-600">{item.account}</div>

                    <div className="text-sm text-gray-600">{item.holder}</div>

                    <div className="text-sm text-gray-600">{item.ifsc}</div>

                    <div className="text-sm text-gray-600 break-all">
                      {item.id}
                    </div>

                    {/* ACTION */}
                    <div className="flex items-center gap-3">
                      <img
                        src={item.qr}
                        className="w-16 h-16 rounded-xl border border-black/10 bg-white p-2"
                        alt=""
                      />

                      <button className="h-9 px-4 rounded-lg bg-black text-white text-sm font-medium hover:opacity-90 transition-all">
                        Delete
                      </button>
                    </div>
                  </div>

                  {/* MOBILE */}
                  <div className="xl:hidden">
                    <div className="flex flex-col gap-5">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-start gap-4">
                          <div className="w-10 h-10 rounded-lg border-2 border-dashed border-black flex items-center justify-center text-sm font-semibold shrink-0">
                            {index + 1}
                          </div>

                          <div>
                            <h3 className="text-sm font-semibold text-[#111827]">
                              {item.mode}
                            </h3>

                            <p className="text-xs text-gray-500 mt-1">
                              {item.bank}
                            </p>
                          </div>
                        </div>

                        <img
                          src={item.qr}
                          className="w-20 h-20 rounded-xl border border-black/10 bg-white p-2"
                          alt=""
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <p className="text-xs uppercase text-gray-400">
                            Account
                          </p>

                          <p className="text-sm font-medium text-[#111827] mt-1">
                            {item.account}
                          </p>
                        </div>

                        <div>
                          <p className="text-xs uppercase text-gray-400">
                            Holder
                          </p>

                          <p className="text-sm font-medium text-[#111827] mt-1">
                            {item.holder}
                          </p>
                        </div>

                        <div>
                          <p className="text-xs uppercase text-gray-400">
                            UPI ID
                          </p>

                          <p className="text-sm font-medium text-[#111827] mt-1 break-all">
                            {item.id}
                          </p>
                        </div>

                        <div className="flex items-end">
                          <button className="h-10 px-4 rounded-lg bg-black text-white text-sm font-medium w-full sm:w-auto hover:opacity-90 transition-all">
                            Delete QR
                          </button>
                        </div>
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
