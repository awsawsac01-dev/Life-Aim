"use client";

import Image from "next/image";
import React from "react";

import {
  Search,
  ShoppingCart,
  ArrowRight,
  Star,
  ShieldCheck,
} from "lucide-react";

import { DashboardSidebar } from "@/components/DashboardSidebar";
import { Button } from "@/components/ui/button";

export default function PurchasePage() {
  const products = [
    {
      name: "Health Cure Juice",
      image: "/product1.png",
      mrp: "₹5000",
      price: "₹3300",
      pv: "50 PV",
      desc: "Daily wellness nutrition with herbal immunity support.",
    },

    {
      name: "Bio Magnetic Mattress",
      image: "/product2.png",
      mrp: "₹15000",
      price: "₹10250",
      pv: "100 PV",
      desc: "Advanced comfort support for better sleep quality.",
    },

    {
      name: "Dream World Package",
      image: "/product3.png",
      mrp: "₹1449",
      price: "₹1451",
      pv: "99 PV",
      desc: "Business learning and personal growth package.",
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
                    Premium Marketplace
                  </span>
                </div>

                <div className="mt-7">
                  <h1 className="text-[54px] font-[700] tracking-[-2px] leading-[0.95] text-black">
                    Discover
                    <br />
                    Premium Products
                  </h1>

                  <p className="text-[15px] text-gray-500 mt-5 max-w-2xl leading-relaxed">
                    Explore wellness, business and lifestyle products curated
                    for your growth and success.
                  </p>
                </div>

                {/* STATS */}
                <div className="flex flex-wrap gap-10 mt-10">
                  {[
                    {
                      title: "Products",
                      value: "120+",
                    },

                    {
                      title: "Orders",
                      value: "8.4K",
                    },

                    {
                      title: "Customers",
                      value: "24K",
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
              </div>

              {/* RIGHT */}
              <div className="border-t xl:border-t-0 xl:border-l border-[#f3f4f6] p-8 lg:p-10 flex flex-col justify-between">
                <div>
                  <div className="w-14 h-14 rounded-2xl border border-[#eceff3] flex items-center justify-center">
                    <ShoppingCart className="w-6 h-6 text-black" />
                  </div>

                  <div className="mt-8">
                    <p className="text-[13px] text-gray-500">
                      Marketplace Rating
                    </p>

                    <h2 className="text-[58px] font-[700] tracking-[-2px] text-black mt-3 leading-none">
                      4.9
                    </h2>

                    <div className="flex items-center gap-1 mt-4">
                      {[1, 2, 3, 4, 5].map((_, idx) => (
                        <Star
                          key={idx}
                          className="w-4 h-4 fill-black text-black"
                        />
                      ))}
                    </div>
                  </div>
                </div>

                {/* BOTTOM */}
                <div className="mt-10 pt-6 border-t border-[#f3f4f6]">
                  <div className="flex items-center gap-4">
                    <div className="w-11 h-11 rounded-2xl border border-[#eceff3] flex items-center justify-center">
                      <ShieldCheck className="w-5 h-5 text-black" />
                    </div>

                    <div>
                      <p className="text-[12px] text-gray-500">Secure Orders</p>

                      <h4 className="text-[15px] font-medium text-black mt-1">
                        Trusted Marketplace
                      </h4>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* SEARCH */}
          <div className="rounded-[28px] border border-[#eceff3] bg-white p-5 mb-7">
            <div className="flex flex-col xl:flex-row xl:items-center gap-5">
              {/* INPUT */}
              <div className="relative flex-1">
                <Search className="w-5 h-5 text-gray-400 absolute top-1/2 left-5 -translate-y-1/2" />

                <input
                  type="text"
                  placeholder="Search products..."
                  className="w-full h-14 rounded-2xl border border-black bg-white pl-14 pr-5 text-black placeholder:text-gray-500 outline-none"
                />
              </div>

              {/* CART */}
              <Button className="h-14 px-7 rounded-2xl border border-black bg-black hover:bg-white hover:text-black text-white transition-all duration-300">
                <ShoppingCart className="w-4 h-4 mr-2" />
                My Cart
              </Button>
            </div>
          </div>

          {/* PRODUCTS */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {products.map((product, idx) => (
              <div
                key={idx}
                className="group relative rounded-[32px] bg-white overflow-hidden h-full flex flex-col"
              >
                {/* SNAKE BORDER */}
                <div className="absolute inset-0 rounded-[32px] p-[1.5px] overflow-hidden">
                  <div className="absolute inset-0 snake-border rounded-[32px]" />

                  <div className="absolute inset-[1.5px] rounded-[30px] bg-white" />
                </div>

                {/* CONTENT */}
                <div className="relative z-10 flex flex-col h-full">
                  {/* IMAGE */}
                  <div className="relative h-[320px] bg-[#fafafa] overflow-hidden rounded-t-[30px]">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-contain p-8 transition-all duration-500 group-hover:scale-[1.03]"
                    />
                  </div>

                  {/* BODY */}
                  <div className="p-7 flex flex-col flex-1">
                    {/* TOP */}
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h2 className="text-[26px] font-[700] tracking-[-1px] text-black leading-tight min-h-[68px]">
                          {product.name}
                        </h2>

                        <p className="text-[14px] text-gray-500 mt-3 leading-relaxed min-h-[52px]">
                          {product.desc}
                        </p>
                      </div>

                      {/* BADGE */}
                      <div className="h-9 px-4 rounded-full border border-[#eceff3] flex items-center justify-center shrink-0">
                        <span className="text-[12px] font-medium text-black">
                          {product.pv}
                        </span>
                      </div>
                    </div>

                    {/* PRICE */}
                    <div className="mt-7">
                      <div className="flex items-end gap-4">
                        <h3 className="text-[36px] font-[700] tracking-[-1px] text-black leading-none">
                          {product.price}
                        </h3>

                        <span className="text-[15px] text-gray-400 line-through mb-1">
                          {product.mrp}
                        </span>
                      </div>
                    </div>

                    {/* SPACER */}
                    <div className="flex-1" />

                    {/* ACTIONS */}
                    <div className="flex gap-3 mt-8">
                      <input
                        type="number"
                        placeholder="Qty"
                        className="w-24 h-12 rounded-2xl border border-black bg-white px-4 text-black outline-none"
                      />

                      <Button className="group/btn flex-1 h-12 rounded-2xl border border-black bg-black hover:bg-orange-500 hover:border-orange-500 text-white transition-all duration-300">
                        <span className="flex items-center gap-2">
                          Add To Cart
                          <ArrowRight className="w-4 h-4 transition-all duration-300 group-hover/btn:translate-x-1" />
                        </span>
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
