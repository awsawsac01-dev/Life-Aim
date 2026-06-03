"use client";

import React, { useState } from "react";

import { DashboardSidebar } from "@/components/DashboardSidebar";

import Lottie from "lottie-react";

import activityAnimation from "@/public/animations/bug.json";

import { Search, X } from "lucide-react";

const activities = [
  {
    id: "#1021",
    user: "Rahul Sharma",
    email: "rahul@gmail.com",
    action: "LOGIN",
    field: "Login Status",
    oldValue: "Offline",
    newValue: "Online",
    ip: "192.168.0.1",
    time: "10:45 PM",
    color: "bg-green-100 text-green-600",
    avatar: "R",
  },

  {
    id: "#1022",
    user: "Priya Singh",
    email: "priya@gmail.com",
    action: "UPDATE",
    field: "Phone Number",
    oldValue: "98765",
    newValue: "912345",
    ip: "172.10.2.1",
    time: "11:20 PM",
    color: "bg-blue-100 text-blue-600",
    avatar: "P",
  },

  {
    id: "#1023",
    user: "Kiran Patel",
    email: "kiran@gmail.com",
    action: "DELETE",
    field: "Withdrawal Request",
    oldValue: "₹12,000",
    newValue: "Deleted",
    ip: "11.20.10.2",
    time: "11:50 PM",
    color: "bg-red-100 text-red-600",
    avatar: "K",
  },

  {
    id: "#1024",
    user: "Admin",
    email: "admin@mlm.com",
    action: "SETTINGS",
    field: "Commission %",
    oldValue: "5%",
    newValue: "8%",
    ip: "45.10.20.1",
    time: "12:15 AM",
    color: "bg-purple-100 text-purple-600",
    avatar: "A",
  },
];

export default function UserActivityLogsPage() {
  const [search, setSearch] = useState("");

  const [selectedUser, setSelectedUser] = useState<any>(null);

  const filteredActivities = activities.filter((item) =>
    item.user.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="flex min-h-screen bg-[#f6f8fc]">
      <DashboardSidebar role="owner" />

      <main className="flex-1 overflow-y-auto">
        <div className="p-6 md:p-10">
          {/* HEADER */}
          <div className="mb-8">
            {/* TOP SECTION */}
            <div className="flex items-center justify-between gap-6 flex-wrap">
              {/* LEFT TEXT */}
              <div>
                <h1 className="text-4xl font-black text-[#111827] tracking-[-2px] leading-none">
                  User Activity
                </h1>

                <p className="text-sm text-gray-500 mt-4 max-w-[650px] leading-[1.7]">
                  Track every database-level activity performed by users,
                  including login sessions, profile updates, purchases,
                  deletions and admin-level SQL changes.
                </p>
              </div>

              {/* RIGHT LOTTIE */}
              <div className="hidden lg:flex items-center justify-center w-[180px] h-[180px] shrink-0">
                <Lottie
                  animationData={activityAnimation}
                  loop={true}
                  className="w-full h-full"
                />
              </div>
            </div>

            {/* SEARCH BELOW */}
            <div className="relative mt-8 w-full max-w-[420px]">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-black" />

              <input
                type="text"
                placeholder="Search user..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full h-14 rounded-2xl border border-black bg-white text-black pl-12 pr-4 outline-none text-sm font-medium"
              />
            </div>
          </div>

          {/* TABLE */}
          <div className="rounded-[30px] border border-[#ececec] bg-white overflow-hidden">
            {/* TABLE HEADER */}
            <div className="grid grid-cols-[80px_220px_160px_200px_220px_150px_140px] min-w-[1250px] bg-[#fafafa] border-b border-[#ececec]">
              {[
                "ID",
                "USER",
                "ACTION",
                "FIELD",
                "VALUE CHANGES",
                "IP ADDRESS",
                "TIME",
              ].map((item, index) => (
                <div
                  key={index}
                  className="px-6 py-5 text-[13px] font-bold text-[#6b7280]"
                >
                  {item}
                </div>
              ))}
            </div>

            {/* ROWS */}
            <div className="overflow-x-auto">
              {filteredActivities.map((activity, index) => (
                <div
                  key={index}
                  onClick={() => setSelectedUser(activity)}
                  className="grid grid-cols-[80px_220px_160px_200px_220px_150px_140px] min-w-[1250px] border-b border-[#f3f3f3] hover:bg-[#fafafa] transition-all cursor-pointer"
                >
                  <div className="px-6 py-5 font-semibold text-[#111827]">
                    {activity.id}
                  </div>

                  {/* USER */}
                  <div className="px-6 py-5 flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-[#eef2ff] flex items-center justify-center font-bold text-[#111827]">
                      {activity.avatar}
                    </div>

                    <div>
                      <h3 className="text-[14px] font-semibold text-[#111827]">
                        {activity.user}
                      </h3>

                      <p className="text-[12px] text-[#9ca3af]">
                        {activity.email}
                      </p>
                    </div>
                  </div>

                  {/* ACTION */}
                  <div className="px-6 py-5">
                    <span
                      className={`px-4 py-2 rounded-xl text-[12px] font-semibold ${activity.color}`}
                    >
                      {activity.action}
                    </span>
                  </div>

                  {/* FIELD */}
                  <div className="px-6 py-5 text-[14px] text-[#4b5563]">
                    {activity.field}
                  </div>

                  {/* VALUE */}
                  <div className="px-6 py-5 flex items-center gap-3">
                    <div className="px-3 py-1 rounded-lg bg-[#f3f4f6] text-black text-[13px]">
                      {activity.oldValue}
                    </div>

                    <span className="text-[#9ca3af]">→</span>

                    <div className="px-3 py-1 rounded-lg bg-[#dcfce7] text-[13px] text-[#16a34a]">
                      {activity.newValue}
                    </div>
                  </div>

                  {/* IP */}
                  <div className="px-6 py-5 text-[14px] text-[#4b5563]">
                    {activity.ip}
                  </div>

                  {/* TIME */}
                  <div className="px-6 py-5 text-[14px] text-[#4b5563]">
                    {activity.time}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* DIALOG */}
          {/* DIALOG */}
          {selectedUser && (
            <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
              {/* DIALOG BOX */}
              <div className="relative w-full max-w-[1150px] h-[90vh] rounded-[32px] bg-white shadow-2xl overflow-hidden flex flex-col">
                {/* CLOSE BUTTON */}
                <button
                  onClick={() => setSelectedUser(null)}
                  className="absolute top-5 right-5 z-50 w-12 h-12 rounded-2xl bg-[#f3f4f6] hover:bg-[#e5e7eb] flex items-center justify-center transition-all"
                >
                  <X className="w-5 h-5 text-black" />
                </button>

                {/* SCROLLABLE CONTENT */}
                <div
                  className="flex-1 overflow-y-auto"
                  style={{
                    scrollbarWidth: "none",
                    msOverflowStyle: "none",
                  }}
                >
                  <style jsx>{`
                    div::-webkit-scrollbar {
                      display: none;
                    }
                  `}</style>
                  {/* HEADER */}
                  <div className="px-8 pt-8 pb-6 border-b border-[#ececec]">
                    <div className="flex items-center gap-5 flex-wrap">
                      {/* PROFILE IMAGE */}
                      <img
                        src={`https://api.dicebear.com/7.x/notionists/svg?seed=${selectedUser.user}`}
                        alt={selectedUser.user}
                        className="w-24 h-24 rounded-[28px] border border-[#ececec] object-cover bg-[#fafafa]"
                      />

                      {/* USER INFO */}
                      <div>
                        <h2 className="text-[38px] font-black text-[#111827] tracking-[-2px] leading-none">
                          {selectedUser.user}
                        </h2>

                        <p className="text-[#9ca3af] text-sm mt-3">
                          Complete account history and SQL database activity
                          logs
                        </p>

                        <div className="flex items-center gap-3 mt-5 flex-wrap">
                          <div className="px-4 py-2 rounded-xl bg-[#f3f4f6] text-sm font-medium text-[#4b5563]">
                            {selectedUser.email}
                          </div>

                          <div
                            className={`px-4 py-2 rounded-xl text-sm font-semibold ${selectedUser.color}`}
                          >
                            {selectedUser.action}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* BODY */}
                  <div className="p-8 space-y-6">
                    {[1, 2, 3, 4, 5, 6, 7].map((item) => (
                      <div
                        key={item}
                        className="rounded-[28px] border border-[#ececec] bg-white overflow-hidden"
                      >
                        {/* TOP */}
                        <div className="px-6 py-5 border-b border-[#f3f3f3] flex items-center justify-between flex-wrap gap-4">
                          <div className="flex items-center gap-4">
                            {/* SMALL PROFILE */}
                            <img
                              src={`https://api.dicebear.com/7.x/notionists/svg?seed=${selectedUser.user}${item}`}
                              alt=""
                              className="w-14 h-14 rounded-2xl border border-[#ececec] bg-[#fafafa]"
                            />

                            <div>
                              <h3 className="text-[18px] font-bold text-[#111827]">
                                {selectedUser.action}
                              </h3>

                              <p className="text-sm text-[#9ca3af] mt-1">
                                {selectedUser.time} • {selectedUser.ip}
                              </p>
                            </div>
                          </div>

                          <div
                            className={`px-4 py-2 rounded-xl text-sm font-semibold ${selectedUser.color}`}
                          >
                            {selectedUser.action}
                          </div>
                        </div>

                        {/* CONTENT */}
                        <div className="p-6">
                          {/* GRID */}
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                            {/* FIELD */}
                            <div className="rounded-2xl bg-[#fafafa] p-5">
                              <p className="text-sm text-[#9ca3af]">
                                Changed Field
                              </p>

                              <h4 className="font-bold text-[#111827] mt-3 text-[17px]">
                                {selectedUser.field}
                              </h4>
                            </div>

                            {/* OLD VALUE */}
                            <div className="rounded-2xl bg-[#fafafa] p-5">
                              <p className="text-sm text-[#9ca3af]">
                                Old Value
                              </p>

                              <div className="mt-3 inline-flex px-4 py-2 rounded-xl bg-[#f3f4f6] text-[#6b7280] text-sm font-medium">
                                {selectedUser.oldValue}
                              </div>
                            </div>

                            {/* NEW VALUE */}
                            <div className="rounded-2xl bg-[#fafafa] p-5">
                              <p className="text-sm text-[#9ca3af]">
                                New Value
                              </p>

                              <div className="mt-3 inline-flex px-4 py-2 rounded-xl bg-[#dcfce7] text-[#16a34a] text-sm font-semibold">
                                {selectedUser.newValue}
                              </div>
                            </div>
                          </div>

                          {/* EXTRA SQL INFO */}
                          <div className="grid grid-cols-1 md:grid-cols-4 gap-5 mt-5">
                            <div className="rounded-2xl border border-[#ececec] p-5">
                              <p className="text-sm text-[#9ca3af]">
                                SQL Table
                              </p>

                              <h4 className="font-bold text-black mt-2">
                                users_table
                              </h4>
                            </div>

                            <div className="rounded-2xl border border-[#ececec] p-5">
                              <p className="text-sm text-[#9ca3af]">Device</p>

                              <h4 className="font-bold text-black mt-2">
                                Chrome / Windows
                              </h4>
                            </div>

                            <div className="rounded-2xl border border-[#ececec] p-5">
                              <p className="text-sm text-[#9ca3af]">Login IP</p>

                              <h4 className="font-bold text-black mt-2">
                                {selectedUser.ip}
                              </h4>
                            </div>

                            <div className="rounded-2xl border border-[#ececec] p-5">
                              <p className="text-sm text-[#9ca3af]">
                                Last Active
                              </p>

                              <h4 className="font-bold text-black mt-2">
                                2 mins ago
                              </h4>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
