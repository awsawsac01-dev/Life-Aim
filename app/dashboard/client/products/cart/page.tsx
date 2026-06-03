"use client";

import React from "react";
import Lottie from "lottie-react";

import phonepeAnimation from "@/public/animations/p1.json";
import gpayAnimation from "@/public/animations/p5.json";
import paytmAnimation from "@/public/animations/p3.json";
import cardAnimation from "@/public/animations/p4.json";
import Image from "next/image";

import {
  CreditCard,
  ShoppingCart,
  Trash2,
  Truck,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";

import { DashboardSidebar } from "@/components/DashboardSidebar";
import { Button } from "@/components/ui/button";

export default function CartPage() {
  const cartItems = [
    {
      product: "Health Cure Juice",
      image: "/product1.png",
      qty: 2,
      price: "₹3700",
      pv: "100",
      gst: "150",
    },

    {
      product: "Bio Magnetic Mattress",
      image: "/product2.png",
      qty: 1,
      price: "₹10250",
      pv: "100",
      gst: "250",
    },
  ];

  return (
    <div className="flex min-h-screen bg-white -ml-70">
      <DashboardSidebar role="client" />

      <main className="flex-1 overflow-auto">
        <div className="max-w-[1700px] mx-auto px-6 lg:px-8 py-7">
          {/* HERO */}
          <div className="rounded-[34px] border border-[#eceff3] bg-white overflow-hidden mb-7">
            <div className="grid grid-cols-1 xl:grid-cols-[1.2fr_0.8fr]">
              {/* LEFT */}
              <div className="p-8 lg:p-10">
                <div className="inline-flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-black" />

                  <span className="text-[13px] font-medium text-gray-500">
                    Secure Shopping Cart
                  </span>
                </div>

                <div className="mt-7">
                  <h1 className="text-[54px] font-[700] tracking-[-2px] leading-[0.95] text-black">
                    Review Your
                    <br />
                    Cart Items
                  </h1>

                  <p className="text-[15px] text-gray-500 mt-5 max-w-2xl leading-relaxed">
                    Manage products, quantities and complete your order
                    securely.
                  </p>
                </div>

                {/* STATS */}
                <div className="flex flex-wrap gap-10 mt-10">
                  {[
                    {
                      title: "Products",
                      value: "02",
                    },

                    {
                      title: "Total PV",
                      value: "200",
                    },

                    {
                      title: "Delivery",
                      value: "Free",
                    },
                  ].map((item, idx) => (
                    <div key={idx}>
                      <p className="text-[13px] text-gray-500">{item.title}</p>

                      <h3 className="text-[36px] font-[700] tracking-[-1px] text-black mt-2">
                        {item.value}
                      </h3>
                    </div>
                  ))}
                </div>
                {/* PAYMENT METHODS */}
                <div className="mt-10">
                  <div className="flex items-center justify-between">
                    <p className="text-[11px] uppercase tracking-[0.16em] text-black">
                      Payment Methods
                    </p>

                    {/* ICONS */}
                    <div className="flex items-center gap-3">
                      {/* PHONEPE */}
                      <div className="w-16 h-16 rounded-2xl border border-[#eceff3] flex items-center justify-center overflow-hidden hover:border-[#5f259f]/40 transition-all duration-300">
                        <Lottie
                          animationData={phonepeAnimation}
                          loop={true}
                          className="w-[58px] h-[58px]"
                        />
                      </div>

                      {/* GPAY */}
                      <div className="w-16 h-16 rounded-2xl border border-[#eceff3] flex items-center justify-center overflow-hidden hover:border-[#4285F4]/40 transition-all duration-300">
                        <Lottie
                          animationData={gpayAnimation}
                          loop={true}
                          className="w-[58px] h-[58px]"
                        />
                      </div>

                      {/* PAYTM */}
                      <div className="w-16 h-16 rounded-2xl border border-[#eceff3] flex items-center justify-center overflow-hidden hover:border-[#00baf2]/40 transition-all duration-300">
                        <Lottie
                          animationData={paytmAnimation}
                          loop={true}
                          className="w-[58px] h-[58px]"
                        />
                      </div>

                      {/* CARD */}
                      <div className="w-16 h-16 rounded-2xl border border-[#eceff3] flex items-center justify-center overflow-hidden hover:border-orange-300 transition-all duration-300">
                        <Lottie
                          animationData={cardAnimation}
                          loop={true}
                          className="w-[58px] h-[58px]"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* RIGHT */}
            </div>
          </div>

          {/* MAIN */}
          <div className="grid grid-cols-1 xl:grid-cols-[1fr_380px] gap-6">
            {/* LEFT */}
            {/* BOTTOM */}
            <div className="space-y-5">
              {cartItems.map((item, idx) => (
                <div
                  key={idx}
                  className="group relative rounded-[34px] bg-white overflow-hidden"
                >
                  {/* SNAKE BORDER */}
                  <div className="absolute inset-0 rounded-[34px] p-[1.5px] overflow-hidden">
                    <div className="absolute inset-0 snake-border rounded-[34px]" />

                    <div className="absolute inset-[1.5px] rounded-[32px] bg-white" />
                  </div>

                  {/* CONTENT */}
                  <div className="relative z-10 p-6">
                    <div className="flex flex-col xl:flex-row gap-7">
                      {/* IMAGE */}
                      <div className="relative w-full xl:w-[210px] h-[210px] rounded-[30px] border border-[#edf1f5] bg-[#fafafa] overflow-hidden shrink-0">
                        <Image
                          src={item.image}
                          alt={item.product}
                          fill
                          className="object-contain p-6"
                        />
                      </div>

                      {/* DETAILS */}
                      <div className="flex-1">
                        {/* TOP */}
                        <div className="flex flex-col xl:flex-row xl:items-start xl:justify-between gap-5">
                          {/* LEFT */}
                          <div>
                            <h2 className="text-[34px] font-[800] tracking-[-2px] text-[#111827] leading-tight">
                              {item.product}
                            </h2>

                            <div className="flex flex-wrap items-center gap-3 mt-5">
                              <div className="h-10 px-5 rounded-full border border-[#eceff3] flex items-center justify-center">
                                <span className="text-[12px] font-semibold text-[#111827]">
                                  {item.pv} PV
                                </span>
                              </div>

                              <div className="h-10 px-5 rounded-full border border-[#eceff3] flex items-center justify-center">
                                <span className="text-[12px] font-semibold text-[#111827]">
                                  GST {item.gst}
                                </span>
                              </div>
                            </div>
                          </div>

                          {/* PRICE */}
                          <div className="xl:text-right">
                            <p className="text-[11px] uppercase tracking-[0.16em] text-gray-400">
                              Total Price
                            </p>

                            <h3 className="text-[44px] leading-none font-[800] tracking-[-3px] text-[#111827] mt-4">
                              {item.price}
                            </h3>
                          </div>
                        </div>

                        {/* BOTTOM */}
                        <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-5 mt-7 pt-5 border-t border-[#f1f4f7]">
                          {/* QUANTITY */}
                          <div className="flex items-center gap-4">
                            <span className="text-[13px] font-medium text-gray-500">
                              Quantity
                            </span>

                            <div className="flex items-center rounded-xl border border-[#e7ebf0] overflow-hidden">
                              {/* MINUS */}
                              <button className="group/minus relative overflow-hidden w-10 h-10 border-r = flex items-center justify-center bg-transparent">
                                <span className="absolute inset-0 overflow-hidden">
                                  <span className="absolute top-[-140%] right-[-120%] h-[260%] w-[220%]  transition-all duration-700 ease-out " />
                                </span>

                                <span className="relative z-10 text-[20px] font-semibold text-[#111827] transition-all duration-300 ">
                                  −
                                </span>
                              </button>

                              {/* QTY */}
                              <div className="w-12 h-10 flex items-center justify-center bg-white">
                                <span className="text-[14px] font-semibold text-[#111827]">
                                  {item.qty}
                                </span>
                              </div>

                              {/* PLUS */}
                              <button className="group/plus relative overflow-hidden w-10 h-10 border-l border-[#eef2f6] flex items-center justify-center ">
                                <span className="absolute inset-0 overflow-hidden">
                                  <span className="absolute top-[-140%] right-[-120%] h-[260%] w-[220%] " />
                                </span>

                                <span className="relative z-10 text-[20px] font-semibold text-[#111827] transition-all duration-300 ">
                                  +
                                </span>
                              </button>
                            </div>
                          </div>

                          {/* ACTIONS */}
                          <div className="flex items-center gap-2">
                            <button className="group/remove relative overflow-hidden w-10 h-10 rounded-xl border border-[#eceff3] flex items-center justify-center bg-transparent">
                              <span className="absolute inset-0 overflow-hidden rounded-xl">
                                <span className="absolute top-[-140%] right-[-120%] h-[260%] w-[220%] rotate-[25deg] transition-all duration-700 ease-out  " />
                              </span>

                              <Trash2 className="relative z-10 w-4 h-4 text-gray-500 transition-all duration-300 " />
                            </button>

                            <button className="group/save relative overflow-hidden h-10 px-5 rounded-xl border border-[#eceff3] bg-transparent">
                              <span className="absolute inset-0 overflow-hidden rounded-xl">
                                <span className="absolute top-[-140%] right-[-120%] h-[260%] w-[220%] rotate-[25deg]  transition-all duration-700 ease-out  " />
                              </span>

                              <span className="relative z-10 text-[13px] font-semibold text-[#111827] transition-all duration-300 ">
                                Save
                              </span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            {/* RIGHT */}
            <div className="space-y-5">
              {/* SUMMARY */}
              <div className="rounded-[30px] border border-[#eceff3] bg-white overflow-hidden">
                {/* HEADER */}
                <div className="p-7 border-b border-[#f3f4f6]">
                  <h2 className="text-[30px] font-[700] tracking-[-1px] text-black">
                    Order Summary
                  </h2>

                  <p className="text-[14px] text-gray-500 mt-2">
                    Payment overview
                  </p>
                </div>

                {/* CONTENT */}
                <div className="p-7">
                  <div className="space-y-5">
                    {[
                      {
                        title: "Subtotal",
                        value: "₹13,950",
                      },

                      {
                        title: "Shipping",
                        value: "Free",
                      },

                      {
                        title: "GST",
                        value: "₹400",
                      },
                    ].map((item, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between"
                      >
                        <span className="text-[14px] text-gray-500">
                          {item.title}
                        </span>

                        <span className="text-[15px] font-medium text-black">
                          {item.value}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* TOTAL */}
                  <div className="mt-7 pt-6 border-t border-[#f3f4f6] flex items-center justify-between">
                    <span className="text-[16px] font-medium text-black">
                      Grand Total
                    </span>

                    <h3 className="text-[34px] font-[700] tracking-[-1px] text-black">
                      ₹13,950
                    </h3>
                  </div>

                  {/* BUTTON */}
                  <Button className="group/btn w-full mt-7 h-13 rounded-2xl border border-black bg-black hover:bg-white hover:text-black text-white transition-all duration-300">
                    <span className="flex items-center gap-2">
                      <CreditCard className="w-4 h-4" />
                      Proceed To Payment
                      <ArrowRight className="w-4 h-4 transition-all duration-300 group-hover/btn:translate-x-1" />
                    </span>
                  </Button>
                </div>
              </div>

              {/* DELIVERY */}
              <div className="rounded-[30px] border border-[#eceff3] bg-white overflow-hidden">
                {/* HEADER */}
                <div className="p-7 border-b border-[#f3f4f6]">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-2xl border border-[#eceff3] flex items-center justify-center">
                      <Truck className="w-5 h-5 text-black" />
                    </div>

                    <div>
                      <h3 className="text-[24px] font-[700] tracking-[-1px] text-black">
                        Delivery Type
                      </h3>

                      <p className="text-[13px] text-gray-500 mt-1">
                        Choose delivery method
                      </p>
                    </div>
                  </div>
                </div>

                {/* OPTIONS */}
                <div className="p-7 space-y-4">
                  {["Self Pickup", "Courier Delivery"].map((item, idx) => (
                    <label
                      key={idx}
                      className="flex items-center justify-between rounded-2xl border border-[#eceff3] px-5 py-4 cursor-pointer hover:border-black transition-all duration-300"
                    >
                      <div className="flex items-center gap-4">
                        <input
                          type="radio"
                          name="delivery"
                          className="w-4 h-4"
                        />

                        <span className="text-[14px] font-medium text-black">
                          {item}
                        </span>
                      </div>

                      <CheckCircle2 className="w-4 h-4 text-gray-400" />
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
