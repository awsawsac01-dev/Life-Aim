"use client";

import { DashboardSidebar } from "@/components/DashboardSidebar";

export default function Page() {
  const members = [
    {
      id: "LA005526",
      name: "Rafi",
      sponsor: "LA100001",
      mobile: "900000789",
      email: "testing@gmail.com",
      amount: "₹48,000",
      status: "Active",
      payout: "Completed",
      avatar: "https://i.pravatar.cc/100?img=11",
    },
    {
      id: "LA588550",
      name: "Basha",
      sponsor: "LA100001",
      mobile: "9000333444",
      email: "testing@gmail.com",
      amount: "₹1,20,000",
      status: "Active",
      payout: "Pending",
      avatar: "https://i.pravatar.cc/100?img=12",
    },
    {
      id: "LA867797",
      name: "Umar",
      sponsor: "LA183474",
      mobile: "9110793186",
      email: "smumarfarooq03@gmail.com",
      amount: "₹72,400",
      status: "Blocked",
      payout: "Processing",
      avatar: "https://i.pravatar.cc/100?img=13",
    },
    {
      id: "LA147344",
      name: "Siddiq",
      sponsor: "LA183474",
      mobile: "9110793183",
      email: "smabsiddiq@gmail.com",
      amount: "₹37,000",
      status: "Active",
      payout: "Completed",
      avatar: "https://i.pravatar.cc/100?img=14",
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
                Profile Access
              </h1>

              <p className="text-sm text-gray-500 mt-1">
                Manage and monitor member profiles
              </p>
            </div>

            <div className="w-11 h-11 rounded-full overflow-hidden border border-black/10 bg-white">
              <img
                src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                className="w-full h-full object-cover"
                alt=""
              />
            </div>
          </div>

          {/* FILTERS */}
          <div className="bg-white border border-black/10 rounded-2xl p-4 shadow-sm mb-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
              {/* SEARCH */}
              <div className="relative">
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
                  placeholder="Search member..."
                  className="h-11 w-full rounded-xl border border-black/10 bg-white pl-11 pr-4 text-sm text-black placeholder:text-gray-500 outline-none focus:border-black"
                />
              </div>

              {/* DATE 1 */}
              <div className="relative">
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
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>

                <input
                  type="date"
                  className="h-11 w-full rounded-xl border border-black/10 bg-white pl-11 pr-4 text-sm text-black outline-none focus:border-black"
                />
              </div>

              {/* DATE 2 */}
              <div className="relative">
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
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>

                <input
                  type="date"
                  className="h-11 w-full rounded-xl border border-black/10 bg-white pl-11 pr-4 text-sm text-black outline-none focus:border-black"
                />
              </div>

              {/* BUTTON */}
              <button className="h-11 rounded-xl bg-white text-black border text-sm font-medium hover:opacity-90 transition-all">
                Search
              </button>
            </div>
          </div>

          {/* STATS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
            {[
              {
                title: "Total Members",
                value: "15,420",
                sub: "+18.5% growth",
              },
              {
                title: "Active Profiles",
                value: "12,920",
                sub: "84% active",
              },
              {
                title: "Blocked Users",
                value: "238",
                sub: "Protected accounts",
              },
              {
                title: "Admin Access",
                value: "MLM",
                sub: "Analytics enabled",
              },
            ].map((card, index) => (
              <div
                key={index}
                className="bg-white border border-black/5 rounded-2xl p-5 shadow-sm"
              >
                <p className="text-sm text-gray-500">{card.title}</p>

                <h2 className="text-3xl font-bold text-[#111827] mt-3">
                  {card.value}
                </h2>

                <p className="text-xs text-gray-400 mt-2">{card.sub}</p>
              </div>
            ))}
          </div>

          {/* TABLE */}
          <div className="bg-white border border-black/5 rounded-2xl overflow-hidden shadow-sm">
            {/* TABLE TOP */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 p-5 border-b border-black/5">
              <div>
                <h2 className="text-xl font-semibold text-[#111827]">
                  Member Directory
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  View all member profile details
                </p>
              </div>

              <button className="h-10 px-5 rounded-xl bg-black text-white text-sm font-medium">
                Export
              </button>
            </div>

            {/* DESKTOP HEADER */}
            <div className="hidden xl:grid grid-cols-[2fr_1fr_1fr_1fr_1.5fr_1fr_120px] gap-4 px-6 py-4 bg-[#fafafa] border-b border-black/5 text-xs font-semibold uppercase tracking-wide text-gray-400">
              <div>Member</div>
              <div>Sponsor</div>
              <div>Status</div>
              <div>Payout</div>
              <div>Contact</div>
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
                  <div className="hidden xl:grid grid-cols-[2fr_1fr_1fr_1fr_1.5fr_1fr_120px] gap-4 items-center">
                    {/* MEMBER */}
                    <div className="flex items-center gap-3">
                      <img
                        src={item.avatar}
                        className="w-12 h-12 rounded-xl object-cover"
                        alt=""
                      />

                      <div>
                        <h3 className="font-semibold text-[#111827] text-sm">
                          {item.id}
                        </h3>

                        <p className="text-xs text-gray-500 mt-0.5">
                          {item.name}
                        </p>
                      </div>
                    </div>

                    {/* SPONSOR */}
                    <div className="text-sm font-medium text-[#111827]">
                      {item.sponsor}
                    </div>

                    {/* STATUS */}
                    <div>
                      <div
                        className={`w-fit px-3 py-1 rounded-full text-xs font-medium
                        ${
                          item.status === "Active"
                            ? "bg-green-50 text-green-600"
                            : "bg-red-50 text-red-500"
                        }`}
                      >
                        {item.status}
                      </div>
                    </div>

                    {/* PAYOUT */}
                    <div>
                      <div
                        className={`w-fit px-3 py-1 rounded-full text-xs font-medium
                        ${
                          item.payout === "Completed"
                            ? "bg-blue-50 text-blue-600"
                            : item.payout === "Pending"
                              ? "bg-yellow-50 text-yellow-600"
                              : "bg-gray-100 text-gray-700"
                        }`}
                      >
                        {item.payout}
                      </div>
                    </div>

                    {/* CONTACT */}
                    <div className="min-w-0">
                      <p className="text-sm text-[#111827] truncate">
                        {item.email}
                      </p>

                      <p className="text-xs text-gray-500 mt-1">
                        {item.mobile}
                      </p>
                    </div>

                    {/* AMOUNT */}
                    <div className="font-semibold text-[#111827]">
                      {item.amount}
                    </div>

                    {/* ACTION */}
                    <div>
                      <button className="h-9 px-4 rounded-lg border border-black/10 bg-black text-white transition-all text-sm font-medium">
                        Open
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

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-3">
                          <div>
                            <h3 className="font-semibold text-[#111827]">
                              {item.id}
                            </h3>

                            <p className="text-sm text-gray-500">{item.name}</p>
                          </div>

                          <div
                            className={`px-3 py-1 rounded-full text-xs font-medium
                            ${
                              item.status === "Active"
                                ? "bg-green-50 text-green-600"
                                : "bg-red-50 text-red-500"
                            }`}
                          >
                            {item.status}
                          </div>
                        </div>

                        <div className="mt-4 space-y-2">
                          <p className="text-sm text-gray-600">
                            Sponsor: {item.sponsor}
                          </p>

                          <p className="text-sm text-gray-600 break-all">
                            {item.email}
                          </p>

                          <p className="text-sm font-semibold text-[#111827]">
                            {item.amount}
                          </p>

                          <button className="mt-2 h-10 px-4 rounded-lg bg-black text-white text-sm font-medium">
                            Open Profile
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
