"use client";

import { DashboardSidebar } from "@/components/DashboardSidebar";

export default function Page() {
  const rejectedFunds = [
    {
      username: "LA588550",
      amount: "₹12,000",
      status: "Rejected",
      payment: "UPI",
      transaction: "TXN84739211",
      receipt:
        "https://images.unsplash.com/photo-1556740749-887f6717d7e4?q=80&w=1200&auto=format&fit=crop",
      requestDate: "18 May 2026",
      rejectDate: "19 May 2026",
      reason: "Invalid Screenshot",
    },
    {
      username: "LA867797",
      amount: "₹48,500",
      status: "Failed",
      payment: "Bank Transfer",
      transaction: "TXN11283922",
      receipt:
        "https://images.unsplash.com/photo-1579621970795-87facc2f976d?q=80&w=1200&auto=format&fit=crop",
      requestDate: "19 May 2026",
      rejectDate: "20 May 2026",
      reason: "Transaction Not Found",
    },
    {
      username: "LA147344",
      amount: "₹72,400",
      status: "Rejected",
      payment: "QR Payment",
      transaction: "TXN99847211",
      receipt:
        "https://images.unsplash.com/photo-1601597111158-2fceff292cdc?q=80&w=1200&auto=format&fit=crop",
      requestDate: "20 May 2026",
      rejectDate: "21 May 2026",
      reason: "Duplicate Request",
    },
  ];

  return (
    <div className="flex min-h-screen bg-[#f4f5f7]">
      <DashboardSidebar role="owner" />

      <div className="flex-1 overflow-hidden">
        <div className="p-4 md:p-6">
          {/* TOP */}
          <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-5 mb-6">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-black/10 bg-white text-xs font-medium text-gray-600 mb-4">
                ● Reject Fund Monitoring
              </div>

              <h1 className="text-3xl md:text-4xl font-bold text-[#111827]">
                Reject Fund List
              </h1>

              <p className="text-sm text-gray-500 mt-3">
                Monitor rejected MLM wallet fund requests and failed payments
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button className="h-11 px-5 rounded-xl border border-black/10 bg-white text-black text-sm font-medium hover:bg-black hover:text-white transition-all">
                Export
              </button>

              <button className="h-11 px-5 rounded-xl bg-black text-white text-sm font-medium hover:opacity-90 transition-all">
                Reject Center
              </button>
            </div>
          </div>

          {/* ALERT */}
          <div className="rounded-2xl border-2 border-dashed border-red-500 bg-transparent p-5 mb-6">
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl border-2 border-dashed border-red-500 flex items-center justify-center text-red-500 text-lg font-semibold shrink-0">
                !
              </div>

              <div>
                <h2 className="text-lg font-semibold text-red-500">
                  Reject Queue Alert
                </h2>

                <p className="text-sm text-red-400 mt-2 leading-6">
                  Some rejected wallet requests require manual verification
                  review.
                </p>
              </div>
            </div>
          </div>

          {/* SEARCH */}
          <div className="bg-white border border-black/5 rounded-2xl p-5 shadow-sm mb-6">
            <div className="flex flex-col lg:flex-row gap-4">
              <input
                placeholder="Search username or transaction ID"
                className="flex-1 h-11 rounded-xl border border-black/10 bg-white px-4 text-sm text-black placeholder:text-gray-500 outline-none focus:border-black"
              />

              <button className="h-11 px-6 rounded-xl bg-black text-white text-sm font-medium hover:opacity-90 transition-all">
                Search
              </button>
            </div>
          </div>

          {/* STATS */}
          <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-4 gap-5 mb-6">
            {/* CARD */}
            <div className="bg-white border border-black/5 rounded-2xl p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Rejected Requests</p>

                  <h2 className="text-3xl font-bold text-[#111827] mt-2">63</h2>
                </div>

                <div className="w-12 h-12 rounded-xl border-2 border-dashed border-black text-black  flex items-center justify-center text-lg">
                  ✕
                </div>
              </div>

              <div className="mt-5 relative w-fit px-4 py-2 rounded-xl border border-orange-400/40 bg-gradient-to-r from-orange-500 to-orange-400 text-xs font-semibold text-white shadow-[0_0_20px_rgba(255,140,0,0.45)] overflow-hidden">
                <div className="absolute top-1 left-2 text-[8px] animate-pulse">
                  ✦
                </div>

                <div className="absolute bottom-1 right-2 text-[7px] animate-pulse">
                  ✧
                </div>

                <span className="relative z-10">Failed Transactions</span>
              </div>
            </div>

            {/* CARD */}
            <div className="bg-white border border-black/5 rounded-2xl p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Rejected Amount</p>

                  <h2 className="text-3xl font-bold text-[#111827] mt-2">
                    ₹3.8L
                  </h2>
                </div>

                <div className="w-12 h-12 rounded-xl border-2 border-dashed border-black text-black  flex items-center justify-center text-lg">
                  ₹
                </div>
              </div>

              <div className="mt-5 relative w-fit px-4 py-2 rounded-xl border border-orange-400/40 bg-gradient-to-r from-orange-500 to-orange-400 text-xs font-semibold text-white shadow-[0_0_20px_rgba(255,140,0,0.45)] overflow-hidden">
                <div className="absolute top-1 left-2 text-[8px] animate-pulse">
                  ✦
                </div>

                <div className="absolute bottom-1 right-2 text-[7px] animate-pulse">
                  ✧
                </div>

                <span className="relative z-10">Declined Wallet Funds</span>
              </div>
            </div>

            {/* CARD */}
            <div className="bg-white border border-black/5 rounded-2xl p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Fraud Alerts</p>

                  <h2 className="text-3xl font-bold text-[#111827] mt-2">17</h2>
                </div>

                <div className="w-12 h-12 rounded-xl border-2 border-dashed border-black text-black  flex items-center justify-center text-lg">
                  ⚠
                </div>
              </div>

              <div className="mt-5 relative w-fit px-4 py-2 rounded-xl border border-orange-400/40 bg-gradient-to-r from-orange-500 to-orange-400 text-xs font-semibold text-white shadow-[0_0_20px_rgba(255,140,0,0.45)] overflow-hidden">
                <div className="absolute top-1 left-2 text-[8px] animate-pulse">
                  ✦
                </div>

                <div className="absolute bottom-1 right-2 text-[7px] animate-pulse">
                  ✧
                </div>

                <span className="relative z-10">Invalid Proofs</span>
              </div>
            </div>

            {/* CARD */}
            <div className="rounded-2xl border-2 border-dashed border-black bg-transparent p-5 flex flex-col justify-between">
              <div>
                <p className="text-sm text-black/60">Wallet Analytics</p>

                <h2 className="text-2xl font-bold text-black mt-4 leading-tight">
                  Reject
                  <br />
                  Requests
                </h2>
              </div>

              <button className="mt-6 h-10 px-5 rounded-xl bg-black text-white text-sm font-medium hover:opacity-90 transition-all w-fit">
                Overview
              </button>
            </div>
          </div>

          {/* REQUEST LIST */}
          <div className="space-y-5">
            {rejectedFunds.map((item, index) => (
              <div
                key={index}
                className="bg-white border border-black/5 rounded-3xl p-5 shadow-sm"
              >
                <div className="flex flex-col 2xl:flex-row gap-6">
                  {/* LEFT */}
                  <div className="flex items-start gap-4 min-w-[280px]">
                    <div className="w-12 h-12 rounded-xl border-2 text-black  border-dashed border-black flex items-center justify-center text-sm font-semibold shrink-0">
                      {index + 1}
                    </div>

                    <div>
                      <div className="flex items-center gap-3 flex-wrap">
                        <h3 className="text-xl font-semibold text-[#111827]">
                          {item.username}
                        </h3>

                        <div className="relative w-fit px-4 py-2 rounded-xl border border-orange-400/40 bg-gradient-to-r from-orange-500 to-orange-400 text-xs font-semibold text-white shadow-[0_0_20px_rgba(255,140,0,0.45)] overflow-hidden">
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
                        {item.transaction}
                      </p>

                      <h2 className="text-3xl font-bold text-[#111827] mt-4">
                        {item.amount}
                      </h2>
                    </div>
                  </div>

                  {/* DETAILS */}
                  <div className="flex-1 grid grid-cols-1 md:grid-cols-5 gap-4">
                    <div className="rounded-2xl border border-black/5 bg-[#fafafa] p-4">
                      <p className="text-xs uppercase text-gray-400 font-semibold">
                        Payment Mode
                      </p>

                      <h3 className="text-sm font-semibold text-[#111827] mt-3">
                        {item.payment}
                      </h3>
                    </div>

                    <div className="rounded-2xl border border-black/5 bg-[#fafafa] p-4">
                      <p className="text-xs uppercase text-gray-400 font-semibold">
                        Request Date
                      </p>

                      <h3 className="text-sm font-semibold text-[#111827] mt-3">
                        {item.requestDate}
                      </h3>
                    </div>

                    <div className="rounded-2xl border border-black/5 bg-[#fafafa] p-4">
                      <p className="text-xs uppercase text-gray-400 font-semibold">
                        Reject Date
                      </p>

                      <h3 className="text-sm font-semibold text-[#111827] mt-3">
                        {item.rejectDate}
                      </h3>
                    </div>

                    <div className="rounded-2xl border border-black/5 bg-[#fafafa] p-4">
                      <p className="text-xs uppercase text-gray-400 font-semibold">
                        Reason
                      </p>

                      <h3 className="text-sm font-semibold text-[#111827] mt-3">
                        {item.reason}
                      </h3>
                    </div>

                    <div className="rounded-2xl border border-black/5 bg-[#fafafa] p-4">
                      <p className="text-xs uppercase text-gray-400 font-semibold">
                        Verification
                      </p>

                      <h3 className="text-sm font-semibold text-[#111827] mt-3">
                        Reject Funds
                      </h3>
                    </div>
                  </div>

                  {/* RECEIPT */}
                  <div className="w-full 2xl:w-[180px]">
                    <img
                      src={item.receipt}
                      className="w-full h-[130px] rounded-2xl object-cover border border-black/5"
                      alt=""
                    />
                  </div>

                  {/* BUTTONS */}
                  <div className="flex flex-row 2xl:flex-col gap-3">
                    <button className="h-11 px-5 rounded-xl bg-black text-white text-sm font-medium hover:opacity-90 transition-all">
                      View
                    </button>

                    <button className="h-11 px-5 rounded-xl border border-black/10 bg-white text-black text-sm font-medium hover:bg-black hover:text-white transition-all">
                      Receipt
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
