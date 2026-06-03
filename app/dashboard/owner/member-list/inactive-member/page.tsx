"use client";

import { DashboardSidebar } from "@/components/DashboardSidebar";

export default function Page() {
  const inactiveMembers = [
    {
      id: "LA183474",
      name: "SM Shafi",
      sponsor: "LA100001",
      mobile: "9110793183",
      status: "Inactive",
      income: "₹0",
      lastActive: "15 Days Ago",
    },
    {
      id: "LA147344",
      name: "Siddiq",
      sponsor: "LA183474",
      mobile: "9110793186",
      status: "Inactive",
      income: "₹1,200",
      lastActive: "28 Days Ago",
    },
    {
      id: "LA588550",
      name: "Basha",
      sponsor: "LA100001",
      mobile: "9000333444",
      status: "Inactive",
      income: "₹0",
      lastActive: "40 Days Ago",
    },
  ];

  return (
    <div className="flex min-h-screen bg-[#f4f5f7]">
      <DashboardSidebar role="owner" />

      <div className="flex-1 overflow-hidden">
        <div className="p-4 md:p-6">
          {/* ALERT */}
          <div className="rounded-3xl border-2 border-dashed border-red-500 bg-white p-5 mb-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">
              <div>
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-red-500/20 bg-red-50 text-xs font-semibold text-red-500 mb-4">
                  ● Inactive Member Alert
                </div>

                <h2 className="text-3xl font-bold text-[#111827]">
                  Inactive Distributors Detected
                </h2>

                <p className="text-sm text-gray-500 mt-2">
                  Some MLM distributors are inactive and require reactivation
                </p>
              </div>

              <div className="w-16 h-16 rounded-2xl border-2 border-dashed border-red-500 flex items-center justify-center text-3xl text-red-500 shrink-0">
                ⚠
              </div>
            </div>
          </div>

          {/* HEADER */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 mb-6">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-black/10 bg-white text-xs font-medium text-gray-600 mb-4">
                ● MLM Activity Monitoring
              </div>

              <h1 className="text-3xl md:text-4xl font-bold text-[#111827]">
                Inactive Distributor
              </h1>

              <p className="text-sm text-gray-500 mt-2">
                Monitor inactive MLM distributors and member activity status
              </p>
            </div>

            <button className="h-11 px-5 rounded-xl bg-black text-white text-sm font-medium hover:opacity-90 transition-all w-fit">
              View Analytics
            </button>
          </div>

          {/* SEARCH */}
          <div className="bg-white border border-black/5 rounded-2xl p-5 shadow-sm mb-6">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
              <input
                placeholder="Search Distributor ID"
                className="h-11 rounded-xl border  border-black  text-black  bg-white px-4 text-sm outline-none focus:border-black"
              />

              <input
                placeholder="Search Sponsor ID"
                className="h-11 rounded-xl border  border-black  text-black  bg-white px-4 text-sm outline-none focus:border-black"
              />

              <input
                type="date"
                className="h-11 rounded-xl border  border-black  text-black  bg-white px-4 text-sm outline-none focus:border-black"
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
                title: "Inactive Members",
                value: "238",
                icon: "⚡",
                label: "No Recent Activity",
              },
              {
                title: "Pending Activation",
                value: "84",
                icon: "⏳",
                label: "Waiting For Action",
              },
              {
                title: "Total Distributors",
                value: "5,842",
                icon: "👥",
                label: "MLM Network",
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

                <div className="mt-5 relative w-fit px-4 py-2 rounded-xl border border-red-400/30 bg-gradient-to-r from-red-500 to-orange-500 text-xs font-semibold text-white shadow-[0_0_18px_rgba(239,68,68,0.35)] overflow-hidden">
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
                  Member
                  <br />
                  Activity
                </h2>
              </div>

              <button className="mt-6 h-10 px-5 rounded-xl bg-black text-white text-sm font-medium w-fit">
                Open
              </button>
            </div>
          </div>

          {/* MEMBER CARDS */}
          <div className="space-y-5">
            {inactiveMembers.map((item, index) => (
              <div
                key={index}
                className="bg-white border border-black/5 rounded-3xl p-5 shadow-sm"
              >
                <div className="flex flex-col xl:flex-row gap-6">
                  {/* LEFT */}
                  <div className="xl:w-[280px]">
                    <div className="flex items-center gap-3 flex-wrap">
                      <div className="w-12 h-12 rounded-xl border-2 text-black border-dashed border-black flex items-center justify-center font-semibold">
                        {index + 1}
                      </div>

                      <div className="relative px-4 py-2 rounded-xl border border-red-400/30 bg-gradient-to-r from-red-500 to-orange-500 text-xs font-semibold text-white shadow-[0_0_18px_rgba(239,68,68,0.35)] overflow-hidden">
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
                      {item.id}
                    </h2>

                    <p className="text-sm text-gray-500 mt-1">{item.name}</p>

                    <div className="mt-6">
                      <p className="text-xs uppercase text-gray-400 font-semibold">
                        Wallet Income
                      </p>

                      <h3 className="text-4xl font-bold text-red-500 mt-2">
                        {item.income}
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
                          label: "Mobile Number",
                          value: item.mobile,
                        },
                        {
                          label: "Last Active",
                          value: item.lastActive,
                        },
                        {
                          label: "Current Status",
                          value: item.status,
                        },
                        {
                          label: "Distributor ID",
                          value: item.id,
                        },
                        {
                          label: "Income Status",
                          value:
                            item.income === "₹0" ? "No Income" : "Low Income",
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
                      Reactivate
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
                  Inactive Members
                </p>

                <h3 className="text-3xl font-bold text-red-500 mt-3">238</h3>
              </div>

              <div className="rounded-2xl bg-[#fafafa] border border-black/5 p-5">
                <p className="text-xs uppercase text-gray-400 font-semibold">
                  Pending Activation
                </p>

                <h3 className="text-3xl font-bold text-orange-500 mt-3">84</h3>
              </div>

              <div className="rounded-2xl bg-[#fafafa] border border-black/5 p-5">
                <p className="text-xs uppercase text-gray-400 font-semibold">
                  Active Network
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
