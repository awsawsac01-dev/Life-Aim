"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, X } from "lucide-react";

interface AssistantChatProps {
  open: boolean;
  onClose: () => void;
}

export default function AssistantChat({ open, onClose }: AssistantChatProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 30, scale: 0.9 }}
          transition={{ duration: 0.3 }}
          className="fixed bottom-24 right-5 z-[9999]"
        >
          <div className="w-[360px] h-[520px] rounded-[34px] border-2 border-orange-500 bg-white shadow-[0_20px_80px_rgba(249,115,22,0.18)] overflow-hidden flex flex-col">
            <div className="h-18 border-b border-orange-100 bg-gradient-to-r from-orange-50 to-white px-5 flex items-center justify-between">
              <div>
                <h3 className="text-[15px] font-semibold text-black">
                  LifeAim Assistant
                </h3>

                <p className="text-[11px] text-orange-500 mt-1">Online now</p>
              </div>

              <button
                onClick={onClose}
                className="w-9 h-9 rounded-full border border-orange-200 flex items-center justify-center hover:bg-orange-500 hover:border-orange-500 transition-all duration-300 group"
              >
                <X className="w-4 h-4 text-black group-hover:text-white transition-all duration-300" />
              </button>
            </div>

            <div className="flex-1 p-5 overflow-y-auto space-y-4 bg-[#fffaf5]">
              <div className="flex justify-start">
                <div className="max-w-[80%] rounded-[22px] rounded-bl-md border border-orange-100 bg-white px-4 py-3 shadow-sm">
                  <p className="text-[13px] text-black leading-relaxed">
                    Hey 👋 Welcome to LifeAim. How can I help you today?
                  </p>
                </div>
              </div>

              <div className="flex justify-end">
                <div className="max-w-[80%] rounded-[22px] rounded-br-md bg-orange-500 px-4 py-3 shadow-lg">
                  <p className="text-[13px] text-white">
                    I need help with my dashboard.
                  </p>
                </div>
              </div>

              <div className="flex justify-start">
                <div className="max-w-[80%] rounded-[22px] rounded-bl-md border border-orange-100 bg-white px-4 py-3 shadow-sm">
                  <p className="text-[13px] text-black leading-relaxed">
                    Sure! Please tell me what issue you're facing.
                  </p>
                </div>
              </div>
            </div>

            <div className="p-4 border-t border-orange-100 bg-white">
              <div className="h-14 rounded-[20px] border border-orange-200 bg-[#fffaf5] px-4 flex items-center gap-3 focus-within:border-orange-500 transition-all duration-300">
                <input
                  type="text"
                  placeholder="Ask something..."
                  className="flex-1 bg-transparent outline-none text-[13px] text-black placeholder:text-gray-400"
                />

                <button className="w-10 h-10 rounded-full bg-orange-500 flex items-center justify-center hover:scale-105 hover:bg-orange-600 transition-all duration-300 shadow-md">
                  <Send className="w-4 h-4 text-white" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
