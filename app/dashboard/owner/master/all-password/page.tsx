"use client";

import { useMemo, useState } from "react";

import {
  Search,
  ShieldCheck,
  Eye,
  EyeOff,
  Copy,
  Download,
  Filter,
  Lock,
  CalendarDays,
  User2,
} from "lucide-react";

import { DashboardSidebar } from "@/components/DashboardSidebar";

export default function Page() {
  const [search, setSearch] = useState("");
  const [visiblePasswords, setVisiblePasswords] = useState<number[]>([]);

  const users = [
    {
      id: "LA183474",
      name: "Usman Shaik",
      email: "admin@lifeaim.com",
      password: "Usman@123",
      role: "Super Admin",
      status: "Active",
      joined: "16 May 2026",
    },

    {
      id: "LA147344",
      name: "Farooq",
      email: "farooq@gmail.com",
      password: "Farooq@456",
      role: "Member",
      status: "Active",
      joined: "14 May 2026",
    },

    {
      id: "LA588550",
      name: "Ameen",
      email: "ameen@gmail.com",
      password: "Ameen@789",
      role: "Team Leader",
      status: "Inactive",
      joined: "12 May 2026",
    },

    {
      id: "LA867797",
      name: "Siddiq",
      email: "siddiq@gmail.com",
      password: "Siddiq@321",
      role: "Premium User",
      status: "Active",
      joined: "10 May 2026",
    },

    {
      id: "LA554422",
      name: "Rahman",
      email: "rahman@gmail.com",
      password: "Rahman@555",
      role: "Member",
      status: "Blocked",
      joined: "08 May 2026",
    },
  ];

  const filteredUsers = useMemo(() => {
    return users.filter(
      (user) =>
        user.name.toLowerCase().includes(search.toLowerCase()) ||
        user.id.toLowerCase().includes(search.toLowerCase()) ||
        user.email.toLowerCase().includes(search.toLowerCase()),
    );
  }, [search]);

  const togglePassword = (index: number) => {
    if (visiblePasswords.includes(index)) {
      setVisiblePasswords(visiblePasswords.filter((item) => item !== index));
    } else {
      setVisiblePasswords([...visiblePasswords, index]);
    }
  };

  const copyPassword = (password: string) => {
    navigator.clipboard.writeText(password);
    alert("Password copied");
  };

  return (
    <div className="flex min-h-screen bg-[#f5f7fb]">
      {/* SIDEBAR */}
      <DashboardSidebar role="owner" />

      {/* MAIN */}
      <main className="flex-1 p-4 md:p-6 overflow-hidden">
        <div className="rounded-[30px] border border-black/20 bg-white overflow-hidden">
          {/* HEADER */}
          <div className="border-b border-black/20 px-6 md:px-8 py-6">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div>
                <h1 className="text-[28px] font-bold text-[#111827]">
                  All Passwords
                </h1>

                <p className="mt-2 text-[#6b7280] text-[14px]">
                  Manage all member login credentials securely
                </p>
              </div>

              <button className="h-[48px] px-5 rounded-[14px] border border-black/10 bg-white text-[#111827] font-semibold text-[13px] hover:bg-[#f9fafb] transition-all flex items-center gap-2">
                <Download className="w-4 h-4 text-[#f59e0b]" />
                Export Data
              </button>
            </div>
          </div>

          {/* CONTENT */}
          <div className="p-5 md:p-7">
            {/* TOP CARDS */}
            <div className="grid md:grid-cols-3 gap-5">
              {/* CARD */}
              <div className="rounded-[24px] border border-black/10 bg-white p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[#6b7280] text-[13px]">Total Accounts</p>

                    <h2 className="mt-2 text-[30px] font-bold text-[#111827]">
                      5
                    </h2>
                  </div>

                  <div className="w-14 h-14 rounded-[18px] bg-[#fff7ed] flex items-center justify-center">
                    <User2 className="w-6 h-6 text-[#f59e0b]" />
                  </div>
                </div>
              </div>

              {/* CARD */}
              <div className="rounded-[24px] border border-black/10 bg-white p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[#6b7280] text-[13px]">
                      Active Accounts
                    </p>

                    <h2 className="mt-2 text-[30px] font-bold text-[#111827]">
                      3
                    </h2>
                  </div>

                  <div className="w-14 h-14 rounded-[18px] bg-[#ecfdf3] flex items-center justify-center">
                    <ShieldCheck className="w-6 h-6 text-[#16a34a]" />
                  </div>
                </div>
              </div>

              {/* CARD */}
              <div className="rounded-[24px] border border-black/10 bg-white p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[#6b7280] text-[13px]">Security Level</p>

                    <h2 className="mt-2 text-[30px] font-bold text-[#111827]">
                      High
                    </h2>
                  </div>

                  <div className="w-14 h-14 rounded-[18px] bg-[#eff6ff] flex items-center justify-center">
                    <Lock className="w-6 h-6 text-[#2563eb]" />
                  </div>
                </div>
              </div>
            </div>

            {/* SEARCH */}
            <div className="mt-7 flex flex-col lg:flex-row gap-4 lg:items-center lg:justify-between">
              <div className="relative w-full lg:max-w-[420px]">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6b7280]" />

                <input
                  type="text"
                  placeholder="Search user..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full h-[50px] rounded-[16px] border border-black/10 bg-white pl-11 pr-4 text-[14px] font-medium text-[#111827] outline-none focus:border-[#f59e0b] transition-all"
                />
              </div>

              <button className="h-[50px] px-5 rounded-[16px] border border-black/10 bg-white text-[#111827] font-semibold text-[13px] flex items-center gap-2 hover:bg-[#fafafa] transition-all">
                <Filter className="w-4 h-4 text-[#f59e0b]" />
                Filter
              </button>
            </div>

            {/* TABLE */}
            <div className="mt-7 overflow-auto rounded-[28px] border border-black/10">
              <table className="w-full min-w-[1100px]">
                {/* HEADER */}
                <thead className="bg-[#fafafa] border-b border-black/10">
                  <tr>
                    <th className="px-6 py-5 text-left text-[12px] font-bold text-[#6b7280]">
                      USER
                    </th>

                    <th className="px-6 py-5 text-left text-[12px] font-bold text-[#6b7280]">
                      USER ID
                    </th>

                    <th className="px-6 py-5 text-left text-[12px] font-bold text-[#6b7280]">
                      PASSWORD
                    </th>

                    <th className="px-6 py-5 text-left text-[12px] font-bold text-[#6b7280]">
                      ROLE
                    </th>

                    <th className="px-6 py-5 text-left text-[12px] font-bold text-[#6b7280]">
                      STATUS
                    </th>

                    <th className="px-6 py-5 text-left text-[12px] font-bold text-[#6b7280]">
                      JOINED
                    </th>

                    <th className="px-6 py-5 text-left text-[12px] font-bold text-[#6b7280]">
                      ACTIONS
                    </th>
                  </tr>
                </thead>

                {/* BODY */}
                <tbody>
                  {filteredUsers.map((user, index) => (
                    <tr
                      key={index}
                      className="border-b border-black/5 hover:bg-[#fafafa] transition-all"
                    >
                      {/* USER */}
                      <td className="px-6 py-5">
                        <div className="flex items-center gap-3">
                          <img
                            src={`https://i.pravatar.cc/150?img=${index + 10}`}
                            alt=""
                            className="w-12 h-12 rounded-2xl object-cover"
                          />

                          <div>
                            <h3 className="text-[14px] font-semibold text-[#111827]">
                              {user.name}
                            </h3>

                            <p className="mt-1 text-[12px] text-[#6b7280]">
                              {user.email}
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* ID */}
                      <td className="px-6 py-5">
                        <span className="text-[13px] font-semibold text-[#111827]">
                          {user.id}
                        </span>
                      </td>

                      {/* PASSWORD */}
                      <td className="px-6 py-5">
                        <div className="flex items-center gap-3">
                          <div className="h-[42px] px-4 rounded-[14px] border border-black/10 bg-[#fafafa] flex items-center">
                            <span className="text-[13px] font-semibold text-[#111827] tracking-wide">
                              {visiblePasswords.includes(index)
                                ? user.password
                                : "••••••••••"}
                            </span>
                          </div>

                          <button
                            onClick={() => togglePassword(index)}
                            className="w-10 h-10 rounded-[12px] border border-black/10 bg-white flex items-center justify-center hover:bg-[#fafafa] transition-all"
                          >
                            {visiblePasswords.includes(index) ? (
                              <EyeOff className="w-4 h-4 text-[#111827]" />
                            ) : (
                              <Eye className="w-4 h-4 text-[#111827]" />
                            )}
                          </button>

                          <button
                            onClick={() => copyPassword(user.password)}
                            className="w-10 h-10 rounded-[12px] border border-black/10 bg-white flex items-center justify-center hover:bg-[#fafafa] transition-all"
                          >
                            <Copy className="w-4 h-4 text-[#111827]" />
                          </button>
                        </div>
                      </td>

                      {/* ROLE */}
                      <td className="px-6 py-5">
                        <div className="w-fit px-4 py-2 rounded-full bg-[#fff7ed] text-[#f59e0b] text-[12px] font-semibold">
                          {user.role}
                        </div>
                      </td>

                      {/* STATUS */}
                      <td className="px-6 py-5">
                        <div
                          className={`w-fit px-4 py-2 rounded-full text-[12px] font-semibold ${
                            user.status === "Active"
                              ? "bg-[#ecfdf3] text-[#16a34a]"
                              : user.status === "Blocked"
                                ? "bg-[#fef2f2] text-[#dc2626]"
                                : "bg-[#f3f4f6] text-[#374151]"
                          }`}
                        >
                          {user.status}
                        </div>
                      </td>

                      {/* DATE */}
                      <td className="px-6 py-5">
                        <div className="flex items-center gap-2">
                          <CalendarDays className="w-4 h-4 text-[#6b7280]" />

                          <span className="text-[13px] font-medium text-[#111827]">
                            {user.joined}
                          </span>
                        </div>
                      </td>

                      {/* ACTION */}
                      <td className="px-6 py-5">
                        <button className="h-[42px] px-5 rounded-[14px] border border-black/10 bg-white text-[#111827] font-semibold text-[13px] hover:bg-[#fafafa] transition-all">
                          View
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
