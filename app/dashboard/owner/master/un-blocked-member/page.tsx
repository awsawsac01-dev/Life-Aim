"use client";

import { DashboardSidebar } from "@/components/DashboardSidebar";

export default function Page() {
  const members = [
    {
      sponsorId: "LA100001",
      userId: "LA100001",
      name: "LIFE AIM MULTI TRADE",
      mobile: "9876543210",
      status: "Active",
      amount: "₹0",
      avatar: "https://i.pravatar.cc/100?img=31",
    },
    {
      sponsorId: "LA100001",
      userId: "LA183474",
      name: "SM Shafi",
      mobile: "9110793183",
      status: "Active",
      amount: "₹3,700",
      avatar: "https://i.pravatar.cc/100?img=32",
    },
    {
      sponsorId: "LA183474",
      userId: "LA147344",
      name: "Siddiq",
      mobile: "9110793183",
      status: "Active",
      amount: "₹17,02,000",
      avatar: "https://i.pravatar.cc/100?img=33",
    },
    {
      sponsorId: "LA183474",
      userId: "LA867797",
      name: "Umar",
      mobile: "9110793186",
      status: "Active",
      amount: "₹17,02,000",
      avatar: "https://i.pravatar.cc/100?img=34",
    },
    {
      sponsorId: "LA100001",
      userId: "LA588550",
      name: "Basha",
      mobile: "9000333444",
      status: "Active",
      amount: "₹7,400",
      avatar: "https://i.pravatar.cc/100?img=35",
    },
    {
      sponsorId: "LA100001",
      userId: "LA005526",
      name: "Rafi",
      mobile: "900000789",
      status: "Active",
      amount: "₹3,70,000",
      avatar: "https://i.pravatar.cc/100?img=36",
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
                Un-Blocked Members
              </h1>

              <p className="text-sm text-gray-500 mt-1">
                Manage active MLM member accounts
              </p>
            </div>

            <div className="w-11 h-11 rounded-full overflow-hidden border border-black/10 bg-white">
              {/* <img
                src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                className="w-full h-full object-cover"
                alt=""
              /> */}
            </div>
          </div>

          {/* ACTIVE ALERT */}
          <div className="rounded-2xl border-2 border-dashed border-green-500 bg-transparent p-5 mb-6">
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl border-2 border-dashed border-green-500 flex items-center justify-center text-green-500 text-lg font-semibold shrink-0">
                ✓
              </div>

              <div>
                <h2 className="text-lg font-semibold text-green-500">
                  Active Members
                </h2>

                <p className="text-sm text-green-400 mt-2 leading-6">
                  These distributor accounts are currently active and verified.
                </p>
              </div>
            </div>
          </div>

          {/* SEARCH */}
          <div className="bg-white border border-black/10 rounded-2xl p-4 shadow-sm mb-6">
            <div className="flex flex-col md:flex-row gap-3">
              <div className="relative flex-1">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-black"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-4.35-4.35m1.85-5.15a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>

                <input
                  placeholder="Search active distributor..."
                  className="w-full h-11 rounded-xl border border-black/10 bg-white pl-11 pr-4 text-sm text-black placeholder:text-gray-500 outline-none focus:border-black"
                />
              </div>

              <button className="h-11 px-6 rounded-xl bg-black text-white text-sm font-medium hover:opacity-90 transition-all">
                Search
              </button>
            </div>
          </div>

          {/* TABLE */}
          <div className="bg-white border border-black/5 rounded-2xl overflow-hidden shadow-sm">
            {/* TOP */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 p-5 border-b border-black/5">
              <div>
                <h2 className="text-xl font-semibold text-[#111827]">
                  Active Member Details
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  List of active MLM distributors
                </p>
              </div>

              <button className="h-10 px-5 rounded-xl bg-black text-white text-sm font-medium hover:opacity-90 transition-all">
                Export List
              </button>
            </div>

            {/* TABLE HEADER */}
            <div className="hidden xl:grid grid-cols-[70px_1fr_1fr_1.5fr_1fr_1fr_1fr_140px] gap-4 px-6 py-4 bg-[#fafafa] border-b border-black/5 text-xs font-semibold uppercase tracking-wide text-gray-400">
              <div>No</div>
              <div>Sponsor</div>
              <div>User ID</div>
              <div>Member</div>
              <div>Mobile</div>
              <div>Status</div>
              <div>Amount</div>
              <div>Action</div>
            </div>

            {/* ROWS */}
            <div className="divide-y divide-black/5">
              {members.map((item, index) => (
                <div
                  key={index}
                  className="px-4 md:px-6 py-5 hover:bg-[#fafafa] transition-all"
                >
                  {/* DESKTOP */}
                  <div className="hidden xl:grid grid-cols-[70px_1fr_1fr_1.5fr_1fr_1fr_1fr_140px] gap-4 items-center">
                    {/* NUMBER */}
                    <div>
                      <div className="w-10 h-10 rounded-lg border-2 border-dashed border-black flex text-black items-center justify-center text-sm font-semibold">
                        {index + 1}
                      </div>
                    </div>

                    {/* SPONSOR */}
                    <div>
                      <p className="text-sm font-semibold text-[#111827]">
                        {item.sponsorId}
                      </p>
                    </div>

                    {/* USER ID */}
                    <div>
                      <p className="text-sm font-semibold text-[#111827]">
                        {item.userId}
                      </p>
                    </div>

                    {/* MEMBER */}
                    <div className="flex items-center gap-3">
                      <img
                        src={item.avatar}
                        className="w-12 h-12 rounded-xl object-cover"
                        alt=""
                      />

                      <div>
                        <h3 className="text-sm font-semibold text-[#111827]">
                          {item.name}
                        </h3>

                        <p className="text-xs text-gray-500 mt-1">MLM Member</p>
                      </div>
                    </div>

                    {/* MOBILE */}
                    <div className="text-sm text-gray-600">{item.mobile}</div>

                    {/* STATUS */}
                    <div>
                      <div className="w-fit px-3 py-1 rounded-full border border-green-200 bg-green-50 text-green-600 text-xs font-medium">
                        {item.status}
                      </div>
                    </div>

                    {/* AMOUNT */}
                    <div className="text-sm font-semibold text-[#111827]">
                      {item.amount}
                    </div>

                    {/* ACTION */}
                    <div>
                      <button className="h-9 px-4 rounded-lg bg-black text-white text-sm font-medium hover:opacity-90 transition-all">
                        Block
                      </button>
                    </div>
                  </div>

                  {/* MOBILE */}
                  <div className="xl:hidden">
                    <div className="flex items-start gap-4">
                      <img
                        src={item.avatar}
                        className="w-14 h-14 rounded-xl object-cover"
                        alt=""
                      />

                      <div className="flex-1">
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <h3 className="text-sm font-semibold text-[#111827]">
                              {item.userId}
                            </h3>

                            <p className="text-xs text-gray-500 mt-1">
                              {item.name}
                            </p>
                          </div>

                          <div className="px-3 py-1 rounded-full border border-green-200 bg-green-50 text-green-600 text-xs font-medium">
                            {item.status}
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                          <div>
                            <p className="text-xs text-gray-400 uppercase">
                              Sponsor ID
                            </p>

                            <p className="text-sm font-medium text-[#111827] mt-1">
                              {item.sponsorId}
                            </p>
                          </div>

                          <div>
                            <p className="text-xs text-gray-400 uppercase">
                              Mobile
                            </p>

                            <p className="text-sm font-medium text-[#111827] mt-1">
                              {item.mobile}
                            </p>
                          </div>

                          <div>
                            <p className="text-xs text-gray-400 uppercase">
                              Amount
                            </p>

                            <p className="text-sm font-semibold text-[#111827] mt-1">
                              {item.amount}
                            </p>
                          </div>

                          <div className="flex items-end">
                            <button className="h-10 px-4 rounded-lg bg-black text-white text-sm font-medium w-full sm:w-auto hover:opacity-90 transition-all">
                              Block Member
                            </button>
                          </div>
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
