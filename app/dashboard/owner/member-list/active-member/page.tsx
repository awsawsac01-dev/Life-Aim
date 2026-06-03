"use client";

import { DashboardSidebar } from "@/components/DashboardSidebar";

export default function Page() {
  const members = [
    {
      sponsor: "LA100001",
      username: "LA005526",
      name: "Rafi",
      doj: "16/05/2026",
      active: "16/05/2026",
      mobile: "900000789",
      side: "Left",
      amount: "370000.00",
      package: "0",
      pv: "10000",
      royalty: "NONE",
      status: "Active",
    },
    {
      sponsor: "LA100001",
      username: "LA100001",
      name: "LIFE AIM MULTI TRADE",
      doj: "14/05/2026",
      active: "01/01/1900",
      mobile: "9876543210",
      side: "-",
      amount: "0",
      package: "ZeroPin",
      pv: "0",
      royalty: "FAST-START-ROYALTY",
      status: "Active",
    },
    {
      sponsor: "LA183474",
      username: "LA147344",
      name: "Siddiq",
      doj: "15/05/2026",
      active: "15/05/2026",
      mobile: "9110793183",
      side: "Right",
      amount: "1702000.00",
      package: "0",
      pv: "46000",
      royalty: "NONE",
      status: "Active",
    },
    {
      sponsor: "LA100001",
      username: "LA183474",
      name: "SM Shafi",
      doj: "14/05/2026",
      active: "15/05/2026",
      mobile: "9110793183",
      side: "Right",
      amount: "3700.00",
      package: "0",
      pv: "100",
      royalty: "ROYALTY-1",
      status: "Active",
    },
  ];

  return (
    <div className="flex min-h-screen bg-[#f4f5f7]">
      <DashboardSidebar role="owner" />

      <div className="flex-1 overflow-hidden">
        <div className="p-4 md:p-6">
          {/* HEADER */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 mb-6">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-black/10 bg-white text-xs font-medium text-gray-600 mb-4">
                ● Active Network Monitoring
              </div>

              <h1 className="text-3xl md:text-4xl font-bold text-[#111827]">
                Active Distributor
              </h1>

              <p className="text-sm text-gray-500 mt-2">
                Monitor MLM distributors, royalty performance and network growth
              </p>
            </div>

            <button className="h-11 px-5 rounded-xl bg-black text-white text-sm font-medium hover:opacity-90 transition-all w-fit">
              Export Report
            </button>
          </div>

          {/* SEARCH */}
          <div className="bg-white border border-black/5 rounded-2xl p-5 shadow-sm mb-6">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
              <input
                placeholder="Search Member ID"
                className="h-11 rounded-xl border border-black  text-black   bg-white px-4 text-sm outline-none focus:border-black"
              />

              <input
                placeholder="Search Sponsor ID"
                className="h-11 rounded-xl border border-black  text-black   bg-white px-4 text-sm outline-none focus:border-black"
              />

              <input
                type="date"
                className="h-11 rounded-xl border border-black  text-black bg-white px-4 text-sm outline-none focus:border-black"
              />

              <button className="h-11 rounded-xl bg-black text-white text-sm font-medium hover:opacity-90 transition-all">
                Search
              </button>
            </div>
          </div>

          {/* STATS */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 mb-6">
            {[
              {
                title: "Active Members",
                value: "5,842",
                icon: "👥",
                label: "Live MLM Network",
              },
              {
                title: "Total Business",
                value: "₹37L",
                icon: "₹",
                label: "Business Volume",
              },
              {
                title: "Total PV",
                value: "56K",
                icon: "⚡",
                label: "Product Volume",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white border border-black/5 rounded-2xl p-5 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500">{item.title}</p>

                    <h2 className="text-3xl font-bold text-[#111827] mt-2">
                      {item.value}
                    </h2>
                  </div>

                  <div className="w-12 h-12 rounded-xl border-2 border-dashed border-black text-black  flex items-center justify-center text-lg">
                    {item.icon}
                  </div>
                </div>

                <div className="mt-5 relative w-fit px-4 py-2 rounded-xl border border-orange-400/40 bg-gradient-to-r from-orange-500 to-orange-400 text-xs font-semibold text-white shadow-[0_0_18px_rgba(255,140,0,0.45)] overflow-hidden">
                  <div className="absolute top-1 left-2 text-[8px] animate-pulse">
                    ✦
                  </div>

                  <div className="absolute bottom-1 right-2 text-[7px] animate-pulse">
                    ✧
                  </div>

                  <span className="relative z-10">{item.label}</span>
                </div>
              </div>
            ))}

            {/* ANALYTICS */}
            <div className="rounded-2xl border-2 border-dashed border-black bg-transparent p-5 flex flex-col justify-between">
              <div>
                <p className="text-sm text-black/60">MLM Analytics</p>

                <h2 className="text-2xl font-bold text-black mt-4">
                  Active
                  <br />
                  Growth
                </h2>
              </div>

              <button className="mt-6 h-10 px-5 rounded-xl bg-black text-white text-sm font-medium w-fit">
                Overview
              </button>
            </div>
          </div>

          {/* MEMBER CARDS */}
          <div className="space-y-5">
            {members.map((item, index) => (
              <div
                key={index}
                className="bg-white border border-black/5 rounded-3xl p-5 shadow-sm"
              >
                <div className="flex flex-col xl:flex-row gap-6">
                  {/* LEFT */}
                  <div className="xl:w-[280px]">
                    <div className="flex items-center gap-3 flex-wrap">
                      <div className="w-12 h-12 text-black rounded-xl border-2 border-dashed border-black flex items-center justify-center font-semibold">
                        {index + 1}
                      </div>

                      <div className="relative px-4 py-2 rounded-xl border border-orange-400/40 bg-gradient-to-r from-orange-500 to-orange-400 text-xs font-semibold text-white shadow-[0_0_18px_rgba(255,140,0,0.45)] overflow-hidden">
                        <div className="absolute top-1 left-2 text-[8px] animate-pulse">
                          ✦
                        </div>

                        <div className="absolute bottom-1 right-2 text-[7px] animate-pulse">
                          ✧
                        </div>

                        <span className="relative z-10">{item.status}</span>
                      </div>
                    </div>

                    <h2 className="text-2xl font-bold text-[#111827] mt-5">
                      {item.username}
                    </h2>

                    <p className="text-sm text-gray-500 mt-1">{item.name}</p>

                    <div className="mt-6">
                      <p className="text-xs uppercase text-gray-400 font-semibold">
                        Business Amount
                      </p>

                      <h3 className="text-4xl font-bold text-green-600 mt-2">
                        ₹{item.amount}
                      </h3>
                    </div>
                  </div>

                  {/* CENTER */}
                  <div className="flex-1">
                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                      {[
                        {
                          label: "Sponsor ID",
                          value: item.sponsor,
                        },
                        {
                          label: "Date Of Joining",
                          value: item.doj,
                        },
                        {
                          label: "Activation Date",
                          value: item.active,
                        },
                        {
                          label: "Mobile Number",
                          value: item.mobile,
                        },
                        {
                          label: "Position Side",
                          value: item.side,
                        },
                        {
                          label: "Package",
                          value: item.package,
                        },
                        {
                          label: "Product Volume",
                          value: item.pv,
                        },
                        {
                          label: "Royalty",
                          value: item.royalty,
                        },
                        {
                          label: "Blocked",
                          value: "False",
                        },
                      ].map((card, idx) => (
                        <div
                          key={idx}
                          className="rounded-2xl border border-black/5 bg-[#fafafa] p-4"
                        >
                          <p className="text-xs uppercase text-gray-400 font-semibold">
                            {card.label}
                          </p>

                          <h3 className="text-sm font-semibold text-[#111827] mt-3 break-all">
                            {card.value}
                          </h3>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* RIGHT */}
                  <div className="xl:w-[220px] flex xl:flex-col gap-3">
                    <button className="flex-1 xl:flex-none h-11 px-5 rounded-xl bg-black text-white text-sm font-medium hover:opacity-90 transition-all">
                      View Profile
                    </button>

                    <button className="flex-1 xl:flex-none h-11 px-5 rounded-xl border border-black/10 bg-white text-black text-sm font-medium hover:bg-black hover:text-white transition-all">
                      More Details
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* SUMMARY */}
          <div className="mt-6 rounded-3xl border-2 border-dashed border-black bg-white p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="rounded-2xl bg-[#fafafa] border border-black/5 p-5">
                <p className="text-xs uppercase text-gray-400 font-semibold">
                  Total Business
                </p>

                <h3 className="text-3xl font-bold text-[#111827] mt-3">
                  ₹37,85,100
                </h3>
              </div>

              <div className="rounded-2xl bg-[#fafafa] border border-black/5 p-5">
                <p className="text-xs uppercase text-gray-400 font-semibold">
                  Total PV
                </p>

                <h3 className="text-3xl font-bold text-orange-500 mt-3">
                  56,100
                </h3>
              </div>

              <div className="rounded-2xl bg-[#fafafa] border border-black/5 p-5">
                <p className="text-xs uppercase text-gray-400 font-semibold">
                  Active Members
                </p>

                <h3 className="text-3xl font-bold text-green-600 mt-3">
                  5,842
                </h3>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
