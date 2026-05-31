"use client";

import { motion } from "framer-motion";
import { HelpCircle, Home } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[85vh] items-center justify-center p-6 bg-transparent">
      <motion.div
        className="max-w-md w-full text-center space-y-6 glass-card rounded-2xl p-8 border border-white/5 shadow-2xl relative overflow-hidden"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
      >
        {/* Top highlight refraction edge */}
        <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent pointer-events-none" />

        {/* Icon */}
        <div className="flex justify-center">
          <div className="w-16 h-16 rounded-2xl bg-[#f4a574]/10 border border-[#f4a574]/20 flex items-center justify-center shadow-lg">
            <HelpCircle size={28} className="text-[#f4a574] drop-shadow-[0_0_8px_rgba(244,165,116,0.4)]" />
          </div>
        </div>

        {/* Heading */}
        <div className="space-y-2">
          <h1 className="text-2xl font-extrabold text-[#faf5f0] tracking-tight">
            404 — Node Not Found
          </h1>
          <p className="text-sm text-[#8a7a6d] leading-relaxed font-medium">
            The requested page coordinate could not be located in our learning matrix directory. Let&apos;s redirect back to grid center.
          </p>
        </div>

        {/* Action buttons */}
        <div className="flex items-center justify-center gap-3 pt-2">
          <Link
            href="/"
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#f4a574] to-[#e87461] hover:shadow-[0_0_15px_rgba(244,165,116,0.35)] text-[#0d0a08] text-xs font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer"
          >
            <Home size={13} strokeWidth={2.5} />
            Back to Dashboard
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
