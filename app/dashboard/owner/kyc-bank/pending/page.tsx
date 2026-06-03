"use client";

import { DashboardSidebar } from "@/components/DashboardSidebar";

export default function Page() {
  const pendingKyc = [
    {
      username: "LA588550",
      fullname: "Basha",
      date: "18 May 2026",
      status: "Pending",
      reason: "Awaiting Verification",
    },
    {
      username: "LA867797",
      fullname: "Umar",
      date: "19 May 2026",
      status: "Under Review",
      reason: "Document Validation",
    },
    {
      username: "LA147344",
      fullname: "Siddiq",
      date: "20 May 2026",
      status: "Pending",
      reason: "Identity Check",
    },
  ];

  return (
    <div className="flex min-h-screen bg-[#f4f5f7]">
      <DashboardSidebar role="owner" />

      <div className="flex-1 overflow-hidden">
        <div className="p-4 md:p-6">
          {/* HEADER */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-[#111827]">
                Pending KYC
              </h1>

              <p className="text-sm text-gray-500 mt-1">
                Monitor MLM KYC applications and pending verification requests
              </p>
            </div>

            <button className="h-10 px-5 rounded-xl bg-black text-white text-sm font-medium hover:opacity-90 transition-all">
              Review Queue
            </button>
          </div>

          {/* ALERT */}
          <div className="rounded-2xl border-2 border-dashed border-red-500 bg-transparent p-5 mb-6">
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl border-2 border-dashed border-red-500 flex items-center justify-center text-red-500 text-lg font-semibold shrink-0">
                !
              </div>

              <div>
                <h2 className="text-lg font-semibold text-red-500">
                  No Data Found
                </h2>

                <p className="text-sm text-red-400 mt-2 leading-6">
                  No completed KYC applications available in review queue.
                </p>
              </div>
            </div>
          </div>

          {/* STATS */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 mb-6">
            {/* CARD */}
            <div className="bg-white border border-black/5 rounded-2xl p-5 shadow-sm">
              <div className="w-12 h-12 rounded-xl border-2 border-dashed border-black text-black flex items-center justify-center text-lg font-semibold">
                ⧖
              </div>

              <p className="text-sm text-gray-500 mt-5">Pending KYC</p>

              <h2 className="text-3xl font-bold text-[#111827] mt-2">214</h2>

              <div className="mt-4 relative w-fit px-4 py-2 rounded-xl border border-orange-400/40 bg-gradient-to-r from-orange-500 to-orange-400 text-xs font-semibold text-white shadow-[0_0_25px_rgba(255,140,0,0.55)] overflow-hidden">
                <div className="absolute top-1 left-2 text-[8px] animate-pulse">
                  ✦
                </div>

                <div className="absolute bottom-1 right-2 text-[7px] animate-pulse">
                  ✧
                </div>

                <span className="relative z-10">Waiting Verification</span>
              </div>
            </div>

            {/* CARD */}
            <div className="bg-white border border-black/5 rounded-2xl p-5 shadow-sm">
              <div className="w-12 h-12 rounded-xl border-2 border-dashed border-black text-black flex items-center justify-center text-lg font-semibold">
                ⧉
              </div>

              <p className="text-sm text-gray-500 mt-5">Under Review</p>

              <h2 className="text-3xl font-bold text-[#111827] mt-2">87</h2>

              <div className="mt-4 relative w-fit px-4 py-2 rounded-xl border border-orange-400/40 bg-gradient-to-r from-orange-500 to-orange-400 text-xs font-semibold text-white shadow-[0_0_25px_rgba(255,140,0,0.55)] overflow-hidden">
                <div className="absolute top-1 left-2 text-[8px] animate-pulse">
                  ✦
                </div>

                <div className="absolute bottom-1 right-2 text-[7px] animate-pulse">
                  ✧
                </div>

                <span className="relative z-10">Verification Stage</span>
              </div>
            </div>

            {/* CARD */}
            <div className="bg-white border border-black/5 rounded-2xl p-5 shadow-sm">
              <div className="w-12 h-12 rounded-xl border-2 border-dashed border-black flex items-center justify-center text-lg font-semibold">
                ⚡
              </div>

              <p className="text-sm text-gray-500 mt-5">Fast Approvals</p>

              <h2 className="text-3xl font-bold text-[#111827] mt-2">52</h2>

              <div className="mt-4 relative w-fit px-4 py-2 rounded-xl text-black border border-orange-400/40 bg-gradient-to-r from-orange-500 to-orange-400 text-xs font-semibold text-white shadow-[0_0_25px_rgba(255,140,0,0.55)] overflow-hidden">
                <div className="absolute top-1 left-2 text-[8px] animate-pulse">
                  ✦
                </div>

                <div className="absolute bottom-1 right-2 text-[7px] animate-pulse">
                  ✧
                </div>

                <span className="relative z-10">Ready For Approval</span>
              </div>
            </div>

            {/* CARD */}
            <div className="rounded-2xl border-2 border-dashed border-black bg-transparent p-5 flex flex-col justify-between">
              <div>
                <p className="text-sm text-black/60">Verification Queue</p>

                <h2 className="text-3xl font-bold text-black mt-5 leading-tight">
                  Pending
                  <br />
                  Requests
                </h2>
              </div>

              <button className="mt-8 h-10 px-5 rounded-xl bg-black text-white text-sm font-medium hover:opacity-90 transition-all w-fit">
                Review
              </button>
            </div>
          </div>

          {/* TABLE */}
          <div className="bg-white border border-black/5 rounded-2xl overflow-hidden shadow-sm">
            {/* TOP */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 p-5 border-b border-black/5">
              <div>
                <h2 className="text-xl font-semibold text-[#111827]">
                  Pending KYC List
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  MLM pending KYC applications awaiting verification
                </p>
              </div>

              <button className="h-10 px-5 rounded-xl bg-black text-white text-sm font-medium hover:opacity-90 transition-all">
                Process Queue
              </button>
            </div>

            {/* ROWS */}
            <div className="p-4 space-y-4">
              {pendingKyc.map((item, index) => (
                <div
                  key={index}
                  className="rounded-2xl border border-black/5 bg-[#fafafa] hover:bg-white transition-all p-5"
                >
                  <div className="flex flex-col xl:flex-row xl:items-center gap-5">
                    {/* LEFT */}
                    <div className="flex items-center gap-4 min-w-[280px]">
                      <div className="w-12 h-12 rounded-xl text-black border-2 border-dashed border-black flex items-center justify-center text-sm font-semibold shrink-0">
                        {index + 1}
                      </div>

                      <div>
                        <div className="flex items-center gap-3 flex-wrap">
                          <h3 className="text-lg font-semibold text-[#111827]">
                            {item.username}
                          </h3>

                          <div className="relative w-fit px-4 py-2 rounded-xl border border-orange-400/40 bg-gradient-to-r from-orange-500 to-orange-400 text-xs font-semibold text-white shadow-[0_0_25px_rgba(255,140,0,0.55)] overflow-hidden">
                            <div className="absolute top-1 left-2 text-[8px] animate-pulse">
                              ✦
                            </div>

                            <div className="absolute bottom-1 right-2 text-[7px] animate-pulse">
                              ✧
                            </div>

                            <span className="relative z-10">{item.status}</span>
                          </div>
                        </div>

                        <p className="text-sm text-gray-500 mt-2">
                          {item.fullname}
                        </p>
                      </div>
                    </div>

                    {/* CENTER */}
                    <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div className="rounded-xl border border-black/5 bg-white p-4">
                        <p className="text-xs uppercase text-gray-400 font-semibold">
                          Date
                        </p>

                        <h3 className="text-sm font-semibold text-[#111827] mt-2">
                          {item.date}
                        </h3>
                      </div>

                      <div className="rounded-xl border border-black/5 bg-white p-4">
                        <p className="text-xs uppercase text-gray-400 font-semibold">
                          Verification
                        </p>

                        <h3 className="text-sm font-semibold text-[#111827] mt-2">
                          KYC Review
                        </h3>
                      </div>

                      <div className="rounded-xl border border-black/5 bg-white p-4">
                        <p className="text-xs uppercase text-gray-400 font-semibold">
                          Reason
                        </p>

                        <h3 className="text-sm font-semibold text-[#111827] mt-2">
                          {item.reason}
                        </h3>
                      </div>
                    </div>

                    {/* BUTTONS */}
                    <div className="flex items-center gap-3">
                      <button className="h-10 px-4 rounded-xl border border-black/10 bg-white text-black text-sm font-medium hover:bg-black hover:text-white transition-all">
                        Reject
                      </button>

                      <button className="h-10 px-4 rounded-xl bg-black text-white text-sm font-medium hover:opacity-90 transition-all">
                        View KYC
                      </button>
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
