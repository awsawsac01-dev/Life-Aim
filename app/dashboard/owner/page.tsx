"use client";

import { useEffect, useRef, useState } from "react";
import CountUp from "react-countup";
import { motion } from "framer-motion";
import {
  Users,
  Wallet,
  ShoppingBag,
  TrendingUp,
  Crown,
  IndianRupee,
  UserCheck,
  UserX,
  Activity,
  ArrowUpRight,
  ArrowDownRight,
  ChevronRight,
  Download,
  Gift,
  Keyboard,
  Package2,
  Network,
  Plus,
  CalendarDays,
  Bell,
  PieChart,
  ArrowRight,
  Sparkles,
  MoreHorizontal,
  User,
  Settings,
  ShieldCheck,
  Palette,
  LogOut,
  ChevronDown,
  Search,
} from "lucide-react";

import { DashboardSidebar } from "@/components/DashboardSidebar";

const stats = [
  {
    title: "Company Balance",
    value: "₹48,75,450",
    icon: Wallet,
    growth: "+12.5%",
    positive: true,
  },
  {
    title: "Total Deposit",
    value: "₹12,40,000",
    icon: IndianRupee,
    growth: "+18.2%",
    positive: true,
  },
  {
    title: "Total Purchase",
    value: "₹8,75,200",
    icon: ShoppingBag,
    growth: "+9.1%",
    positive: true,
  },
  {
    title: "Royalty Distributed",
    value: "₹3,25,000",
    icon: Crown,
    growth: "+4.8%",
    positive: true,
  },
];

const members = [
  {
    title: "Total Members",
    value: "14,892",
    icon: Users,
    color: "from-orange-500 to-orange-400",
  },
  {
    title: "Active Members",
    value: "11,204",
    icon: UserCheck,
    color: "from-emerald-500 to-emerald-400",
  },
  {
    title: "Inactive Members",
    value: "3,688",
    icon: UserX,
    color: "from-red-500 to-red-400",
  },
  {
    title: "Total Team",
    value: "48,291",
    icon: Network,
    color: "from-violet-500 to-violet-400",
  },
];

const recentTransactions = [
  {
    user: "Rahul Sharma",
    amount: "₹45,000",
    type: "Wallet Deposit",
    status: "Success",
  },
  {
    user: "Akash Kumar",
    amount: "₹12,500",
    type: "Payout",
    status: "Pending",
  },
  {
    user: "Priya Singh",
    amount: "₹85,000",
    type: "Product Purchase",
    status: "Success",
  },
  {
    user: "Vikram Patel",
    amount: "₹7,500",
    type: "Royalty Income",
    status: "Success",
  },
];

export default function Page() {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);
  return (
    <div className="flex min-h-screen bg-[#f4f7fb]">
      {/* SIDEBAR */}
      <DashboardSidebar role="owner" />

      {/* MAIN CONTENT */}
      <main className="flex-1 overflow-x-hidden bg-[#f5f5f7]">
        <div className="p-6 md:p-10">
          {/* TOP BAR */}
          <div className="flex items-center justify-between mb-10">
            <div>
              <h1 className="text-[42px] leading-none font-black text-[#111]">
                Analytics
              </h1>

              <div className="mt-5 flex items-center bg-white rounded-full p-1 w-fit shadow-sm border border-gray-200">
                <button className="px-7 h-10 rounded-full bg-[#111] text-white text-sm font-semibold">
                  Full Statistics
                </button>

                <button className="px-7 h-10 rounded-full text-gray-500 text-sm font-semibold">
                  Results Summary
                </button>
              </div>
            </div>

            <div className="relative" ref={dropdownRef}>
              {/* PROFILE BUTTON */}
              <button
                onClick={() => setOpen(!open)}
                className="group flex items-center cursor-pointer gap-2 rounded-2xl transition-all duration-300"
              >
                <div className="relative">
                  <img
                    src="https://www.svgrepo.com/show/384670/account-avatar-profile-user.svg"
                    alt=""
                    className="w-[50px] h-[50px] rounded-2xl object-cover  "
                  />

                  <div className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-[#22c55e] border-2 border-[#ffffff]" />
                </div>
              </button>

              {/* DROPDOWN */}
              <div
                className={`absolute right-0 top-[72px] w-[280px] overflow-hidden rounded-[26px] border border-[#3b2414] bg-gradient-to-b from-[#1a120d] via-[#14100c] to-[#0f0c09] shadow-[0_25px_70px_rgba(255,115,0,0.18)] backdrop-blur-xl transition-all duration-300 z-50 ${
                  open
                    ? "opacity-100 visible translate-y-0 scale-100"
                    : "opacity-0 invisible -translate-y-3 scale-95"
                }`}
              >
                {/* TOP PROFILE */}
                <div className="flex items-center gap-3 px-4 py-4 border-b border-[#1c1d24]">
                  <div className="relative">
                    <img
                      src="https://www.svgrepo.com/show/384670/account-avatar-profile-user.svg"
                      alt=""
                      className="w-[52px] h-[52px] rounded-2xl object-cover"
                    />

                    <div className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-[#22c55e] border-2 border-[#0f1014]" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <h2 className="text-[18px] font-bold text-white truncate leading-none">
                      Ummar Farooq
                    </h2>

                    <p className="text-[13px] text-[#8c8c98] mt-1">
                      Administrator
                    </p>
                  </div>
                </div>

                {/* MENU */}
                <div className="py-2">
                  {/* ITEM */}
                  <button className="group w-full flex items-center justify-between px-4 py-3 hover:bg-[#17181f] transition-all duration-300">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-[#181920] border border-[#262730] flex items-center justify-center">
                        <Palette className="w-4.5 h-4.5 text-[#c3c4cf]" />
                      </div>

                      <span className="text-[15px] font-semibold text-white">
                        Themes
                      </span>
                    </div>

                    <span className="text-[#70707c] text-xs">⌘1</span>
                  </button>

                  {/* ITEM */}
                  <button className="group w-full flex items-center justify-between px-4 py-3 hover:bg-[#17181f] transition-all duration-300">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-[#181920] border border-[#262730] flex items-center justify-center">
                        <Settings className="w-4.5 h-4.5 text-[#c3c4cf]" />
                      </div>

                      <span className="text-[15px] font-semibold text-white">
                        Settings
                      </span>
                    </div>

                    <span className="text-[#70707c] text-xs">⌘2</span>
                  </button>

                  {/* ITEM */}
                  <button className="group w-full flex items-center justify-between px-4 py-3 hover:bg-[#17181f] transition-all duration-300">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-[#181920] border border-[#262730] flex items-center justify-center">
                        <Bell className="w-4.5 h-4.5 text-[#c3c4cf]" />
                      </div>

                      <span className="text-[15px] font-semibold text-white">
                        Notifications
                      </span>
                    </div>

                    <span className="text-[#70707c] text-xs">⌘3</span>
                  </button>

                  {/* DIVIDER */}
                  <div className="h-px bg-[#1d1e26] my-2" />

                  {/* ITEM */}

                  {/* ITEM */}
                  <button className="group w-full flex items-center justify-between px-4 py-3 hover:bg-[#17181f] transition-all duration-300">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-[#181920] border border-[#262730] flex items-center justify-center">
                        <Gift className="w-4.5 h-4.5 text-[#c3c4cf]" />
                      </div>

                      <span className="text-[15px] font-semibold text-white">
                        Data Control
                      </span>
                    </div>

                    <div className="px-2 py-1 rounded-lg bg-[#7c3aed]/20 text-[#c084fc] text-[10px] font-bold uppercase tracking-wider">
                      New
                    </div>
                  </button>
                </div>

                {/* FOOTER */}
              </div>
            </div>
          </div>
          {/* TOP CARDS */}
          {/* TOP CARDS */}
          import CountUp from "react-countup";
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-10">
            {/* CURRENT MONTH BUSINESS */}
            <div className="rounded-[34px] border-2 border-dashed border-gray-300 p-7">
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-[30px] leading-[36px] font-black text-[#111]">
                    Current
                    <br />
                    Business
                  </h2>

                  <div className="mt-6 flex items-center gap-3 text-gray-500">
                    <div className="w-8 h-8 rounded-xl bg-[#eef2ff] flex items-center justify-center">
                      <TrendingUp className="w-4 h-4 text-[#6366f1]" />
                    </div>

                    <span className="font-semibold text-sm">
                      Monthly Growth
                    </span>
                  </div>
                </div>

                <Activity className="w-5 h-5 text-black" />
              </div>

              <h1 className="mt-10 text-[48px] leading-none font-black text-[#111]">
                ₹
                <CountUp
                  end={37}
                  duration={3}
                  suffix="L"
                  enableScrollSpy
                  scrollSpyOnce
                />
              </h1>

              <div className="mt-6 flex items-center gap-2">
                <ArrowUpRight className="w-4 h-4 text-[#16a34a]" />

                <span className="text-[#16a34a] text-sm font-bold">+18.5%</span>

                <span className="text-gray-400 text-sm">this month</span>
              </div>
            </div>

            {/* SAVINGS */}
            <div className="rounded-[34px] border-2 border-dashed border-gray-300 p-6">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full bg-[#ece9ff] flex items-center justify-center">
                  <PieChart className="w-5 h-5 text-[#7c6cff]" fill="#7c6cff" />
                </div>

                <h2 className="text-[20px] font-black text-[#111]">
                  Company Balance
                </h2>
              </div>

              {/* GRAPH */}
              <div className="mt-6 h-[70px] relative">
                <div className="absolute top-1/2 left-0 w-full border-t border-gray-100" />

                <svg
                  viewBox="0 0 260 80"
                  className="w-full h-full"
                  preserveAspectRatio="none"
                >
                  <path
                    d="
            M0 50
            C10 35, 20 25, 30 40
            C40 55, 50 20, 60 38
            C70 60, 80 30, 90 45
            C100 65, 110 25, 120 35
            C130 15, 140 5, 150 28
            C160 48, 170 22, 180 42
            C190 60, 200 12, 210 18
            C220 30, 230 2, 240 14
            C245 20, 250 8, 260 12
          "
                    fill="none"
                    stroke="#67d9d1"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

              <h1 className="mt-4 text-[46px] leading-none font-black text-[#111]">
                ₹
                <CountUp
                  end={48.7}
                  decimals={1}
                  duration={3}
                  suffix="L"
                  enableScrollSpy
                  scrollSpyOnce
                />
              </h1>

              <div className="mt-5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-[#16a34a] text-sm font-bold">
                    ↗ +11%
                  </span>

                  <span className="text-gray-400 text-sm font-medium">
                    balance growth
                  </span>
                </div>

                <button className="w-12 h-12 rounded-full bg-black text-white flex items-center justify-center">
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* MEMBER ANALYTICS */}
            <div className="rounded-[34px] bg-white p-5 shadow-sm w-full max-w-[380px] overflow-hidden">
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-[20px] leading-[1] font-black text-[#111]">
                    Member
                    <br />
                    statistics
                  </h2>

                  <div className="mt-4 inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#dcfce7] text-[#16a34a] text-sm font-bold">
                    ↗ +6%
                  </div>
                </div>

                <button className="w-12 h-12 rounded-2xl bg-[#f4f4f6] flex items-center justify-center shrink-0">
                  <MoreHorizontal className="w-5 h-5 text-gray-500" />
                </button>
              </div>

              <div className="mt-8 flex gap-3">
                <div className="flex flex-col justify-between h-[210px] pb-7 text-[#9ca3af] text-sm font-bold shrink-0">
                  <span>15k</span>
                  <span>10k</span>
                  <span>5k</span>
                  <span>0</span>
                </div>

                <div className="flex-1">
                  <div className="relative h-[210px] border-b border-gray-200">
                    <div className="absolute top-0 left-0 w-full border-t border-dashed border-gray-200" />
                    <div className="absolute top-[33%] left-0 w-full border-t border-dashed border-gray-200" />
                    <div className="absolute top-[66%] left-0 w-full border-t border-dashed border-gray-200" />

                    <div className="absolute bottom-0 left-0 w-full flex items-end justify-center gap-3">
                      {/* TOTAL */}
                      <div className="flex flex-col items-center">
                        <motion.div
                          initial={{ height: 0 }}
                          whileInView={{ height: 90 }}
                          viewport={{ once: true }}
                          transition={{ duration: 1 }}
                          className="w-14 rounded-[20px] bg-[#dbeafe] flex items-end justify-center pb-4 shadow-sm overflow-hidden"
                        >
                          <span className="text-[11px] font-black text-black">
                            <CountUp
                              end={6}
                              duration={3}
                              suffix="k"
                              enableScrollSpy
                            />
                          </span>
                        </motion.div>

                        <span className="mt-3 text-sm font-bold text-gray-500">
                          Total
                        </span>
                      </div>

                      {/* ACTIVE */}
                      <div className="flex flex-col items-center">
                        <motion.div
                          initial={{ height: 0 }}
                          whileInView={{ height: 145 }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.2 }}
                          className="w-14 rounded-[20px] bg-[#e9d5ff] flex items-end justify-center pb-4 shadow-sm overflow-hidden"
                        >
                          <span className="text-[11px] font-black text-black">
                            <CountUp
                              end={6}
                              duration={3}
                              suffix="k"
                              enableScrollSpy
                            />
                          </span>
                        </motion.div>

                        <span className="mt-3 text-sm font-bold text-gray-500">
                          Active
                        </span>
                      </div>

                      {/* DEAD */}
                      <div className="flex flex-col items-center">
                        <motion.div
                          initial={{ height: 0 }}
                          whileInView={{ height: 40 }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.4 }}
                          className="w-14 rounded-[20px] bg-[#fb923c] flex items-end justify-center pb-4 shadow-sm overflow-hidden"
                        >
                          <span className="text-[11px] font-black text-white">
                            <CountUp end={0} duration={2} enableScrollSpy />
                          </span>
                        </motion.div>

                        <span className="mt-3 text-sm font-bold text-gray-500">
                          Dead
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* PLAN CARD */}
            <div className="rounded-[34px] overflow-hidden bg-white shadow-sm">
              <div className="bg-gradient-to-br from-[#47d7df] to-[#27c4c7] p-7 text-white min-h-[240px] relative">
                <Sparkles className="absolute right-6 top-6 w-6 h-6" />

                <h1 className="text-[58px] leading-none font-black">
                  ₹
                  <CountUp
                    end={37}
                    duration={3}
                    suffix="L"
                    enableScrollSpy
                    scrollSpyOnce
                  />
                </h1>

                <p className="mt-2 text-white/80">Total Purchase</p>

                <h2 className="mt-12 text-[32px] leading-[40px] font-black">
                  MLM Admin
                  <br />
                  Analytics Panel
                </h2>
              </div>

              <div className="p-5 flex items-center justify-between">
                <button className="text-[#111] font-semibold">Reports</button>

                <button className="px-8 h-12 rounded-full bg-black text-white font-bold">
                  Open
                </button>
              </div>
            </div>
          </div>
          {/* RECENT PAYMENTS */}
          {/* RECENT PAYMENTS */}
          <div className="mb-10">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-[30px] font-black text-[#111]">
                Recent MLM Activities
              </h2>

              <button className="text-sm font-semibold text-gray-400 hover:text-black transition-all">
                View All
              </button>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
              {/* CARD */}
              <div className="rounded-[28px] border border-black  px-5 py-4 flex items-center justify-between hover:shadow-md transition-all duration-300">
                <div className="flex items-center gap-4 min-w-0">
                  <img
                    src="https://i.pravatar.cc/100?img=22"
                    className="w-14 h-14 rounded-2xl object-cover"
                  />

                  <div className="min-w-0">
                    <h3 className="font-black text-[17px] text-[#111] truncate">
                      SM Shafi
                    </h3>

                    <p className="text-gray-400 text-sm mt-1">
                      Royalty Income Credited
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-5">
                  <h3 className="text-[24px] font-black text-[#111]">₹7,920</h3>

                  <div className="px-4 py-2 rounded-full bg-[#ecfdf3] text-[#16a34a] font-bold text-sm">
                    Success
                  </div>

                  <button className="w-10 h-10 rounded-xl hover:bg-gray-100 flex items-center justify-center transition-all">
                    <MoreHorizontal className="w-5 h-5 text-gray-400" />
                  </button>
                </div>
              </div>

              {/* CARD */}
              <div className="rounded-[28px] border border-black  px-5 py-4 flex items-center justify-between hover:shadow-md transition-all duration-300">
                <div className="flex items-center gap-4 min-w-0">
                  <img
                    src="https://i.pravatar.cc/100?img=24"
                    className="w-14 h-14 rounded-2xl object-cover"
                  />

                  <div className="min-w-0">
                    <h3 className="font-black text-[17px] text-[#111] truncate">
                      Umar
                    </h3>

                    <p className="text-gray-400 text-sm mt-1">
                      Product Purchase Completed
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-5">
                  <h3 className="text-[24px] font-black text-[#111]">
                    ₹17,02,000
                  </h3>

                  <div className="px-4 py-2 rounded-full bg-[#dbeafe] text-[#2563eb] font-bold text-sm">
                    Purchase
                  </div>

                  <button className="w-10 h-10 rounded-xl hover:bg-gray-100 flex items-center justify-center transition-all">
                    <MoreHorizontal className="w-5 h-5 text-gray-400" />
                  </button>
                </div>
              </div>
            </div>
          </div>
          {/* TRANSACTIONS */}
          <div className="rounded-[36px] border border-gray-100 p-7">
            {/* TOP */}
            <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-5 mb-8">
              <div>
                <h2 className="text-[32px] font-black text-[#111]">
                  MLM Transactions
                </h2>

                <p className="text-gray-400 mt-1 text-sm">
                  Latest member wallet, royalty and payout activities
                </p>
              </div>

              <div className="w-full xl:w-[240px] h-14 rounded-2xl border border-black bg-[#f7f7f8] flex items-center px-5">
                <Search className="w-5 h-5 text-black shrink-0" />

                <input
                  placeholder="Search member"
                  className="bg-transparent outline-none border-none ml-3 flex-1 text-sm text-[#111] placeholder:text-black"
                />
              </div>
            </div>

            {/* TABLE HEADER */}
            <div className="hidden xl:grid grid-cols-6 gap-4 px-6 pb-4 border-b border-gray-100 text-gray-400 text-sm font-semibold">
              <span>Member</span>
              <span>Income Type</span>
              <span>Status</span>
              <span>Date</span>
              <span>Amount</span>
              <span>Action</span>
            </div>

            {/* ROWS */}
            <div className="space-y-3 mt-4">
              {/* ROW */}
              <div className="grid xl:grid-cols-6 gap-5 items-center rounded-[28px] border border-transparent hover:border-black px-5 py-5 transition-all duration-300 hover:bg-[#fafafa]">
                <div className="xl:col-span-1 flex items-center gap-4 min-w-0">
                  <input
                    type="checkbox"
                    className="w-4 h-4 rounded-md shrink-0"
                  />

                  <img
                    src="https://i.pravatar.cc/100?img=40"
                    className="w-14 h-14 rounded-2xl object-cover shrink-0"
                  />

                  <div className="min-w-0">
                    <h3 className="font-black text-[#111] text-[20px] truncate">
                      LA183474
                    </h3>

                    <p className="xl:hidden text-sm text-gray-400 mt-1">
                      Matching Income
                    </p>
                  </div>
                </div>

                <div className="hidden xl:block font-semibold text-gray-500">
                  Matching Income
                </div>

                <div>
                  <div className="w-fit px-4 py-2 rounded-full bg-[#ecfdf3] text-[#16a34a] font-bold text-sm">
                    Credited
                  </div>
                </div>

                <div className="font-semibold text-[#111]">May 17, 2026</div>

                <div className="text-[22px] font-black text-[#111]">₹7,920</div>

                <button className="w-fit px-5 h-11 rounded-2xl border border-gray-200 bg-white hover:bg-gray-50 transition-all font-semibold text-[#111]">
                  Details
                </button>
              </div>

              {/* ROW */}
              <div className="grid xl:grid-cols-6 gap-5 items-center rounded-[28px] border border-transparent hover:border-black px-5 py-5 transition-all duration-300 hover:bg-[#fafafa]">
                <div className="xl:col-span-1 flex items-center gap-4 min-w-0">
                  <input
                    type="checkbox"
                    className="w-4 h-4 rounded-md shrink-0"
                  />

                  <img
                    src="https://i.pravatar.cc/100?img=41"
                    className="w-14 h-14 rounded-2xl object-cover shrink-0"
                  />

                  <div className="min-w-0">
                    <h3 className="font-black text-[#111] text-[20px] truncate">
                      LA867797
                    </h3>

                    <p className="xl:hidden text-sm text-gray-400 mt-1">
                      Product Purchase
                    </p>
                  </div>
                </div>

                <div className="hidden xl:block font-semibold text-gray-500">
                  Product Purchase
                </div>

                <div>
                  <div className="w-fit px-4 py-2 rounded-full bg-[#dbeafe] text-[#2563eb] font-bold text-sm">
                    Completed
                  </div>
                </div>

                <div className="font-semibold text-[#111]">May 16, 2026</div>

                <div className="text-[22px] font-black text-[#111]">
                  ₹17,02,000
                </div>

                <button className="w-fit px-5 h-11 rounded-2xl border border-gray-200 bg-white hover:bg-gray-50 transition-all font-semibold text-[#111]">
                  Details
                </button>
              </div>

              {/* ROW */}
              <div className="grid xl:grid-cols-6 gap-5 items-center rounded-[28px] border border-transparent hover:border-black px-5 py-5 transition-all duration-300 hover:bg-[#fafafa]">
                <div className="xl:col-span-1 flex items-center gap-4 min-w-0">
                  <input
                    type="checkbox"
                    className="w-4 h-4 rounded-md shrink-0"
                  />

                  <img
                    src="https://i.pravatar.cc/100?img=42"
                    className="w-14 h-14 rounded-2xl object-cover shrink-0"
                  />

                  <div className="min-w-0">
                    <h3 className="font-black text-[#111] text-[20px] truncate">
                      LA588550
                    </h3>

                    <p className="xl:hidden text-sm text-gray-400 mt-1">
                      Wallet Deposit
                    </p>
                  </div>
                </div>

                <div className="hidden xl:block font-semibold text-gray-500">
                  Wallet Deposit
                </div>

                <div>
                  <div className="w-fit px-4 py-2 rounded-full bg-[#ecfdf3] text-[#16a34a] font-bold text-sm">
                    Success
                  </div>
                </div>

                <div className="font-semibold text-[#111]">May 15, 2026</div>

                <div className="text-[22px] font-black text-[#111]">
                  ₹3,70,000
                </div>

                <button className="w-fit px-5 h-11 rounded-2xl border border-gray-200 bg-white hover:bg-gray-50 transition-all font-semibold text-[#111]">
                  Details
                </button>
              </div>

              {/* ROW */}
              <div className="grid xl:grid-cols-6 gap-5 items-center rounded-[28px] border border-transparent hover:border-black px-5 py-5 transition-all duration-300 hover:bg-[#fafafa]">
                <div className="xl:col-span-1 flex items-center gap-4 min-w-0">
                  <input
                    type="checkbox"
                    className="w-4 h-4 rounded-md shrink-0"
                  />

                  <img
                    src="https://i.pravatar.cc/100?img=43"
                    className="w-14 h-14 rounded-2xl object-cover shrink-0"
                  />

                  <div className="min-w-0">
                    <h3 className="font-black text-[#111] text-[20px] truncate">
                      LA147344
                    </h3>

                    <p className="xl:hidden text-sm text-gray-400 mt-1">
                      Sponsor Income
                    </p>
                  </div>
                </div>

                <div className="hidden xl:block font-semibold text-gray-500">
                  Sponsor Matching Income
                </div>

                <div>
                  <div className="w-fit px-4 py-2 rounded-full bg-[#fef3c7] text-[#d97706] font-bold text-sm">
                    Pending
                  </div>
                </div>

                <div className="font-semibold text-[#111]">May 15, 2026</div>

                <div className="text-[22px] font-black text-[#111]">₹1,920</div>

                <button className="w-fit px-5 h-11 rounded-2xl border border-gray-200 bg-white hover:bg-gray-50 transition-all font-semibold text-[#111]">
                  Details
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
