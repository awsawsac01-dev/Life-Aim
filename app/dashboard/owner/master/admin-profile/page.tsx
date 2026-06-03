"use client";

import { useState } from "react";

import {
  ShieldCheck,
  Mail,
  Phone,
  MapPin,
  CalendarDays,
  Pencil,
  Bell,
  Lock,
  Camera,
  Save,
  User2,
  BadgeCheck,
  Globe,
  Settings2,
  Activity,
} from "lucide-react";

import { DashboardSidebar } from "@/components/DashboardSidebar";

export default function Page() {
  const [profile, setProfile] = useState({
    fullName: "Usman Shaik",
    email: "admin@lifeaim.com",
    phone: "+91 9110793183",
    website: "www.lifeaim.com",
    location: "Kadapa, Andhra Pradesh",
    joinedDate: "16 May 2026",
    notifications: true,
    securityAlerts: true,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

  const toggleSwitch = (field: string) => {
    setProfile((prev: any) => ({
      ...prev,
      [field]: !prev[field],
    }));
  };

  const handleSave = () => {
    alert("Profile Saved Successfully");
  };

  return (
    <div className="flex min-h-screen bg-[#f5f7fb]">
      {/* SIDEBAR */}
      <DashboardSidebar role="owner" />

      {/* MAIN */}
      <main className="flex-1 p-4 md:p-6 overflow-hidden">
        <div className="rounded-[30px] border border-black/20  overflow-hidden">
          {/* HEADER */}
          <div className="border-b border-black/20 px-6 md:px-8 py-6">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div>
                <h1 className="text-[28px] font-bold text-[#111827]">
                  Admin Profile
                </h1>

                <p className="mt-2 text-[#6b7280] text-[14px]">
                  Manage administrator profile & account settings
                </p>
              </div>

              <button className="h-[48px] px-5 rounded-[14px] border border-black/20 bg-white text-[#111827] font-semibold text-[13px] hover:bg-[#f9fafb] transition-all flex items-center gap-2">
                <Settings2 className="w-4 h-4 text-[#f59e0b]" />
                Settings
              </button>
            </div>
          </div>

          {/* CONTENT */}
          <div className="p-5 md:p-7 border border-black/20">
            <div className="grid xl:grid-cols-[340px_1fr] gap-7">
              {/* LEFT PROFILE */}
              <div className="space-y-5">
                {/* PROFILE CARD */}
                <div className="rounded-[24px] border border-black/20 bg-white overflow-hidden">
                  {/* TOP */}
                  <div className="h-[120px] bg-gradient-to-r from-[#fff7ed] via-[#fffaf5] to-[#ffffff]" />

                  {/* PROFILE */}
                  <div className="px-5 pb-6 bg-white">
                    <div className="flex flex-col items-center text-center">
                      <div className="relative -mt-[55px]">
                        <img
                          src="https://i.pravatar.cc/300?img=12"
                          alt=""
                          className="w-[110px] h-[110px] rounded-full object-cover border-[5px] border-white shadow-[0_10px_30px_rgba(0,0,0,0.08)]"
                        />

                        <button className="absolute bottom-1 right-1 w-9 h-9 rounded-full bg-[#f59e0b] text-white flex items-center justify-center shadow-lg hover:scale-105 transition-all">
                          <Camera className="w-4 h-4" />
                        </button>
                      </div>

                      <h2 className="mt-5 text-[22px] font-bold text-[#111827]">
                        {profile.fullName}
                      </h2>

                      <p className="mt-1 text-[#6b7280] text-[13px]">
                        Super Administrator
                      </p>

                      <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#ecfdf3] border border-[#bbf7d0]">
                        <BadgeCheck className="w-4 h-4 text-[#16a34a]" />

                        <span className="text-[#16a34a] text-[12px] font-semibold">
                          Verified Admin
                        </span>
                      </div>
                    </div>

                    {/* STATS */}
                    <div className="grid grid-cols-2 gap-3 mt-6">
                      <div className="rounded-[16px] border border-black/10 bg-white p-4">
                        <p className="text-[#6b7280] text-[11px]">
                          Total Members
                        </p>

                        <h3 className="mt-2 text-[20px] font-bold text-[#111827]">
                          4,582
                        </h3>
                      </div>

                      <div className="rounded-[16px] border border-black/10 bg-white p-4">
                        <p className="text-[#6b7280] text-[11px]">
                          Active Users
                        </p>

                        <h3 className="mt-2 text-[20px] font-bold text-[#111827]">
                          3,904
                        </h3>
                      </div>
                    </div>
                  </div>
                </div>

                {/* SECURITY */}
                <div className="rounded-[24px] border border-black/20 bg-white p-5">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-[14px] border border-black/10 bg-white flex items-center justify-center">
                      <ShieldCheck className="w-5 h-5 text-[#f59e0b]" />
                    </div>

                    <div>
                      <h3 className="text-[16px] font-semibold text-[#111827]">
                        Security Status
                      </h3>

                      <p className="text-[#6b7280] text-[12px]">
                        Account fully protected
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[#374151] text-[13px]">
                        2FA Authentication
                      </span>

                      <span className="text-[#16a34a] text-[12px] font-semibold">
                        Enabled
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-[#374151] text-[13px]">
                        Login Protection
                      </span>

                      <span className="text-[#16a34a] text-[12px] font-semibold">
                        Active
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-[#374151] text-[13px]">
                        Last Login
                      </span>

                      <span className="text-[#111827] text-[12px] font-semibold">
                        2 mins ago
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* RIGHT CONTENT */}
              <div className="space-y-6">
                {/* PERSONAL INFO */}
                <div className="rounded-[24px] border border-black/20 bg-white p-6">
                  {/* TOP */}
                  <div className="flex items-center justify-between flex-wrap gap-4">
                    <div>
                      <h2 className="text-[22px] font-bold text-[#111827]">
                        Personal Information
                      </h2>

                      <p className="mt-1 text-[#6b7280] text-[13px]">
                        Update administrator details
                      </p>
                    </div>

                    <button className="h-[44px] px-5 rounded-[14px] border border-black/10 bg-white text-[#111827] font-semibold text-[13px] hover:bg-[#f9fafb] transition-all flex items-center gap-2">
                      <Pencil className="w-4 h-4 text-[#f59e0b]" />
                      Edit Profile
                    </button>
                  </div>

                  {/* FORM */}
                  <div className="grid md:grid-cols-2 gap-5 mt-7">
                    {/* FULL NAME */}
                    <div>
                      <label className="text-[#374151] text-[12px] font-semibold">
                        Full Name
                      </label>

                      <div className="mt-2 relative">
                        <User2 className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6b7280]" />

                        <input
                          name="fullName"
                          value={profile.fullName}
                          onChange={handleChange}
                          className="w-full h-[48px] rounded-[14px] border border-black/10 bg-white text-[#111827] pl-11 pr-4 text-[13px] font-medium outline-none focus:border-[#f59e0b] transition-all"
                        />
                      </div>
                    </div>

                    {/* EMAIL */}
                    <div>
                      <label className="text-[#374151] text-[12px] font-semibold">
                        Email Address
                      </label>

                      <div className="mt-2 relative">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6b7280]" />

                        <input
                          name="email"
                          value={profile.email}
                          onChange={handleChange}
                          className="w-full h-[48px] rounded-[14px] border border-black/10 bg-white text-[#111827] pl-11 pr-4 text-[13px] font-medium outline-none focus:border-[#f59e0b] transition-all"
                        />
                      </div>
                    </div>

                    {/* PHONE */}
                    <div>
                      <label className="text-[#374151] text-[12px] font-semibold">
                        Phone Number
                      </label>

                      <div className="mt-2 relative">
                        <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6b7280]" />

                        <input
                          name="phone"
                          value={profile.phone}
                          onChange={handleChange}
                          className="w-full h-[48px] rounded-[14px] border border-black/10 bg-white text-[#111827] pl-11 pr-4 text-[13px] font-medium outline-none focus:border-[#f59e0b] transition-all"
                        />
                      </div>
                    </div>

                    {/* WEBSITE */}
                    <div>
                      <label className="text-[#374151] text-[12px] font-semibold">
                        Website
                      </label>

                      <div className="mt-2 relative">
                        <Globe className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6b7280]" />

                        <input
                          name="website"
                          value={profile.website}
                          onChange={handleChange}
                          className="w-full h-[48px] rounded-[14px] border border-black/10 bg-white text-[#111827] pl-11 pr-4 text-[13px] font-medium outline-none focus:border-[#f59e0b] transition-all"
                        />
                      </div>
                    </div>

                    {/* LOCATION */}
                    <div>
                      <label className="text-[#374151] text-[12px] font-semibold">
                        Location
                      </label>

                      <div className="mt-2 relative">
                        <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6b7280]" />

                        <input
                          name="location"
                          value={profile.location}
                          onChange={handleChange}
                          className="w-full h-[48px] rounded-[14px] border border-black/10 bg-white text-[#111827] pl-11 pr-4 text-[13px] font-medium outline-none focus:border-[#f59e0b] transition-all"
                        />
                      </div>
                    </div>

                    {/* JOINED DATE */}
                    <div>
                      <label className="text-[#374151] text-[12px] font-semibold">
                        Joined Date
                      </label>

                      <div className="mt-2 relative">
                        <CalendarDays className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6b7280]" />

                        <input
                          name="joinedDate"
                          value={profile.joinedDate}
                          onChange={handleChange}
                          className="w-full h-[48px] rounded-[14px] border border-black/10 bg-white text-[#111827] pl-11 pr-4 text-[13px] font-medium outline-none focus:border-[#f59e0b] transition-all"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* SETTINGS */}
                <div className="rounded-[24px] border border-black/20 bg-white p-6">
                  <div className="flex items-center justify-between flex-wrap gap-4">
                    <div>
                      <h2 className="text-[22px] font-bold text-[#111827]">
                        Account Settings
                      </h2>

                      <p className="mt-1 text-[#6b7280] text-[13px]">
                        Configure administrator preferences
                      </p>
                    </div>

                    <div className="w-12 h-12 rounded-[14px] border border-black/10 bg-white flex items-center justify-center">
                      <Activity className="w-5 h-5 text-[#f59e0b]" />
                    </div>
                  </div>

                  <div className="mt-7 space-y-4">
                    {/* NOTIFICATIONS */}
                    <div className="flex items-center justify-between rounded-[16px] border border-black/10 bg-white px-4 py-4">
                      <div className="flex items-center gap-3">
                        <Bell className="w-4 h-4 text-[#6b7280]" />

                        <div>
                          <h3 className="text-[13px] font-semibold text-[#111827]">
                            Notifications
                          </h3>

                          <p className="text-[#6b7280] text-[11px]">
                            Receive dashboard alerts
                          </p>
                        </div>
                      </div>

                      <button
                        onClick={() => toggleSwitch("notifications")}
                        className={`w-11 h-6 rounded-full flex items-center px-1 transition-all ${
                          profile.notifications ? "bg-[#f59e0b]" : "bg-gray-300"
                        }`}
                      >
                        <div
                          className={`w-4 h-4 rounded-full bg-white transition-all ${
                            profile.notifications ? "ml-auto" : ""
                          }`}
                        />
                      </button>
                    </div>

                    {/* SECURITY */}
                    <div className="flex items-center justify-between rounded-[16px] border border-black/10 bg-white px-4 py-4">
                      <div className="flex items-center gap-3">
                        <Lock className="w-4 h-4 text-[#6b7280]" />

                        <div>
                          <h3 className="text-[13px] font-semibold text-[#111827]">
                            Security Alerts
                          </h3>

                          <p className="text-[#6b7280] text-[11px]">
                            Notify suspicious logins
                          </p>
                        </div>
                      </div>

                      <button
                        onClick={() => toggleSwitch("securityAlerts")}
                        className={`w-11 h-6 rounded-full flex items-center px-1 transition-all ${
                          profile.securityAlerts
                            ? "bg-[#f59e0b]"
                            : "bg-gray-300"
                        }`}
                      >
                        <div
                          className={`w-4 h-4 rounded-full bg-white transition-all ${
                            profile.securityAlerts ? "ml-auto" : ""
                          }`}
                        />
                      </button>
                    </div>
                  </div>

                  {/* SAVE */}
                  <div className="mt-7 flex justify-end">
                    <button
                      onClick={handleSave}
                      className="h-[48px] px-6 rounded-[14px] border border-[#f59e0b]  text-black font-semibold text-[13px] flex items-center gap-2 hover:opacity-90 transition-all"
                    >
                      <Save className="w-4 h-4" />
                      Save Changes
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
