"use client";

import { useState } from "react";

import {
  Camera,
  Upload,
  ImageIcon,
  Trash2,
  Save,
  User2,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

import { DashboardSidebar } from "@/components/DashboardSidebar";

export default function Page() {
  const [preview, setPreview] = useState("https://i.pravatar.cc/400?img=12");

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setPreview(imageUrl);
    }
  };

  return (
    <div className="flex min-h-screen bg-[#f5f7fb]">
      {/* SIDEBAR */}
      <DashboardSidebar role="owner" />

      {/* MAIN */}
      <main className="flex-1 p-4 md:p-6 overflow-hidden">
        <div className="rounded-[30px] border border-[#e8edf5] shadow-[0_10px_40px_rgba(15,23,42,0.04)] overflow-hidden">
          {/* TOP */}
          <div className="border-b border-[#eef2f7] px-6 md:px-8 py-6">
            <h1 className="text-[28px] font-bold text-[#111827]">
              Change Profile Image
            </h1>

            <p className="mt-2 text-[#8b95a7] text-[14px]">
              Update member profile photo professionally
            </p>
          </div>

          {/* CONTENT */}
          <div className="p-6 md:p-8">
            <div className="grid xl:grid-cols-[380px_1fr] gap-8">
              {/* LEFT */}
              <div className="rounded-[28px] border border-black bg-[#fbfcfe] p-6">
                {/* PROFILE */}
                <div className="flex flex-col items-center text-center">
                  <div className="relative">
                    <img
                      src={preview}
                      alt=""
                      className="w-[180px] h-[180px] rounded-full object-cover border-[6px] border-black/60 "
                    />
                  </div>

                  <h2 className="mt-6 text-[22px] font-bold text-[#111827]">
                    LA183474
                  </h2>

                  <p className="mt-2 text-[#8b95a7] text-[13px]">
                    Premium Member
                  </p>

                  <div className="mt-5 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#ecfdf3] border border-[#bbf7d0]">
                    <CheckCircle2 className="w-4 h-4 text-[#16a34a]" />

                    <span className="text-[#16a34a] text-[12px] font-semibold">
                      Active Account
                    </span>
                  </div>
                </div>

                {/* INFO */}
                <div className="mt-8 space-y-4">
                  <div className="rounded-[18px] border border-[#e7edf5] bg-white p-4">
                    <p className="text-[#94a3b8] text-[12px]">
                      Current Image Size
                    </p>

                    <h3 className="mt-2 text-[15px] font-semibold text-[#111827]">
                      1024 x 1024 px
                    </h3>
                  </div>

                  <div className="rounded-[18px] border border-[#e7edf5] bg-white p-4">
                    <p className="text-[#94a3b8] text-[12px]">
                      Supported Formats
                    </p>

                    <h3 className="mt-2 text-[15px] font-semibold text-[#111827]">
                      JPG, PNG, WEBP
                    </h3>
                  </div>
                </div>
              </div>

              {/* RIGHT */}
              <div className="rounded-[28px] border border-[#eef2f7] bg-white p-6 md:p-8">
                {/* HEADER */}
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div>
                    <h2 className="text-[24px] font-bold text-[#111827]">
                      Upload New Image
                    </h2>

                    <p className="mt-2 text-[#8b95a7] text-[14px]">
                      Choose a professional member profile picture
                    </p>
                  </div>
                </div>

                {/* UPLOAD AREA */}
                <div className="mt-8">
                  <label
                    htmlFor="imageUpload"
                    className="group relative flex flex-col items-center justify-center rounded-[28px] border-2 border-dashed border-black bg-[#fbfcfe] px-6 py-14 cursor-pointer hover:border-[#f59e0b] hover:bg-[#fffaf2] transition-all"
                  >
                    <div className="w-20 h-20 rounded-full bg-white border border-[#e5ebf3] flex items-center justify-center shadow-sm group-hover:scale-105 transition-all">
                      <Upload className="w-8 h-8 text-[#f59e0b]" />
                    </div>

                    <h3 className="mt-6 text-[18px] font-semibold text-[#111827]">
                      Upload profile image
                    </h3>

                    <p className="mt-2 text-[#8b95a7] text-[13px] text-center max-w-[300px]">
                      Drag & drop your image here or click to browse files
                    </p>

                    <div className="mt-5 inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#e7edf5] bg-white">
                      <AlertCircle className="w-4 h-4 text-[#6b7280]" />

                      <span className="text-[#6b7280] text-[12px] font-medium">
                        Max upload size 5MB
                      </span>
                    </div>

                    <input
                      id="imageUpload"
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      className="hidden"
                    />
                  </label>
                </div>

                {/* ACTIONS */}
                <div className="mt-10 flex flex-wrap items-center gap-4">
                  <button className="h-[50px] px-6 rounded-[16px] bg-[#f59e0b] text-white font-semibold text-[14px] flex items-center gap-2 hover:opacity-90 transition-all">
                    <Save className="w-4 h-4" />
                    Save Image
                  </button>

                  <button className="h-[50px] px-6 rounded-[16px] border border-[#dbe3ef] bg-white text-[#374151] font-semibold text-[14px] flex items-center gap-2 hover:bg-[#f9fafb] transition-all">
                    <Trash2 className="w-4 h-4" />
                    Remove Image
                  </button>

                  <button className="h-[50px] px-6 rounded-[16px] border border-[#dbe3ef] bg-white text-[#374151] font-semibold text-[14px] flex items-center gap-2 hover:bg-[#f9fafb] transition-all">
                    <User2 className="w-4 h-4" />
                    Reset Default
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
