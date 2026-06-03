"use client";

import { DashboardSidebar } from "@/components/DashboardSidebar";

export default function Page() {
  const newsData = [
    {
      title: "New Royalty Bonus Released",
      news: "All qualified members received royalty income successfully.",
    },
    {
      title: "Server Maintenance",
      news: "Platform maintenance scheduled on Sunday night.",
    },
    {
      title: "New Joining Offer",
      news: "Special joining bonus activated for premium packages.",
    },
  ];

  return (
    <div className="flex min-h-screen bg-[#f4f5f7]">
      {/* SIDEBAR */}
      <DashboardSidebar role="owner" />

      {/* MAIN */}
      <div className="flex-1 overflow-hidden mt-5">
        <div className="p-4 md:p-6">
          {/* HEADER */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-[#111827]">
                Set News
              </h1>

              <p className="text-sm text-gray-500 mt-1">
                Manage company announcements and updates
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

          {/* MAIN CARD */}
          <div className="bg-white border border-black/5 rounded-2xl overflow-hidden shadow-sm">
            {/* TOP SECTION */}
            <div className="p-5 border-b border-black/5">
              <div className="grid grid-cols-1 xl:grid-cols-[0.9fr_1.1fr] gap-6">
                {/* LEFT CARD */}
                <div className="rounded-2xl border-2 border-dashed border-black p-6 flex flex-col justify-between min-h-[240px] bg-transparent">
                  <div>
                    <p className="text-sm text-black/60">MLM Admin Panel</p>

                    <h2 className="text-3xl font-bold text-black mt-5 leading-tight">
                      News
                      <br />
                      Management
                    </h2>
                  </div>

                  <div className="mt-8">
                    <div className="inline-flex items-center gap-2 rounded-full border-2 border-dashed border-black px-4 py-2 text-sm text-black font-medium">
                      ● Live Notifications
                    </div>
                  </div>
                </div>

                {/* RIGHT FORM */}
                <div className="flex flex-col gap-5">
                  {/* TITLE */}
                  <div>
                    <label className="text-sm font-medium text-[#111827] block mb-2">
                      News Title
                    </label>

                    <div className="relative">
                      <input
                        placeholder="Enter news title..."
                        className="w-full h-11 rounded-xl border border-black/10 bg-white px-4 text-sm text-black placeholder:text-gray-500 outline-none focus:border-black transition-all"
                      />
                    </div>
                  </div>

                  {/* NEWS */}
                  <div>
                    <label className="text-sm font-medium text-[#111827] block mb-2">
                      News Description
                    </label>

                    <textarea
                      rows={6}
                      placeholder="Write latest company announcements..."
                      className="w-full rounded-xl border border-black/10 bg-white p-4 text-sm text-black placeholder:text-gray-500 outline-none resize-none focus:border-black transition-all"
                    />
                  </div>

                  {/* BUTTON */}
                  <div className="flex justify-end">
                    <button className="h-11 px-6 rounded-xl bg-black text-white text-sm font-medium hover:opacity-90 transition-all">
                      Save News
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* TABLE HEADER */}
            <div className="hidden xl:grid grid-cols-[70px_1fr_2fr_140px] gap-4 px-6 py-4 bg-[#fafafa] border-b border-black/5 text-xs font-semibold uppercase tracking-wide text-gray-400">
              <div>No</div>
              <div>Title</div>
              <div>Description</div>
              <div>Action</div>
            </div>

            {/* ROWS */}
            <div className="divide-y divide-black/5">
              {newsData.map((item, index) => (
                <div
                  key={index}
                  className="px-4 md:px-6 py-5 hover:bg-[#fafafa] transition-all"
                >
                  {/* DESKTOP */}
                  <div className="hidden xl:grid grid-cols-[70px_1fr_2fr_140px] gap-4 items-center">
                    {/* NUMBER */}
                    <div>
                      <div className="w-10 h-10 rounded-lg bg-white text-black flex items-center justify-center text-sm font-semibold">
                        {index + 1}
                      </div>
                    </div>

                    {/* TITLE */}
                    <div>
                      <h3 className="text-sm font-semibold text-[#111827]">
                        {item.title}
                      </h3>

                      <p className="text-xs text-gray-500 mt-1">
                        Company update
                      </p>
                    </div>

                    {/* NEWS */}
                    <div>
                      <p className="text-sm text-gray-600 leading-6">
                        {item.news}
                      </p>
                    </div>

                    {/* ACTION */}
                    <div className="flex items-center gap-2">
                      <button className="h-9 px-4 rounded-lg bg-red-50 text-red-500 text-sm font-medium hover:bg-red-100 transition-all">
                        Delete
                      </button>

                      <button className="w-9 h-9 rounded-lg border border-black/10 flex items-center justify-center text-sm bg-black text-white transition-all">
                        →
                      </button>
                    </div>
                  </div>

                  {/* MOBILE */}
                  <div className="xl:hidden">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-lg bg-black text-white flex items-center justify-center text-sm font-semibold shrink-0">
                        {index + 1}
                      </div>

                      <div className="flex-1">
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <h3 className="text-sm font-semibold text-[#111827]">
                              {item.title}
                            </h3>

                            <p className="text-xs text-gray-500 mt-1">
                              Company update
                            </p>
                          </div>

                          <button className="h-9 px-4 rounded-lg bg-red-50 text-red-500 text-sm font-medium">
                            Delete
                          </button>
                        </div>

                        <p className="text-sm text-gray-600 leading-6 mt-4">
                          {item.news}
                        </p>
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
