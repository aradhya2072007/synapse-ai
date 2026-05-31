"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { AlertTriangle, RefreshCw, Home } from "lucide-react";
import Link from "next/link";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error("SynapseAI system error:", error);
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center p-6 bg-transparent">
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
          <div className="w-16 h-16 rounded-2xl bg-[#e87461]/10 border border-[#e87461]/20 flex items-center justify-center shadow-lg">
            <AlertTriangle size={28} className="text-[#e87461] drop-shadow-[0_0_8px_rgba(232,116,97,0.4)]" />
          </div>
        </div>

        {/* Heading */}
        <div className="space-y-2">
          <h1 className="text-xl font-bold text-[#faf5f0] tracking-tight">
            Synapse Node Connection Mismatch
          </h1>
          <p className="text-sm text-[#8a7a6d] leading-relaxed font-medium">
            We encountered a routing mismatch in our learning matrix. Try reloading the module or connection keys.
          </p>
        </div>

        {/* Error message */}
        {error.message && (
          <div className="rounded-xl border border-white/5 bg-[#1a1210]/60 px-4 py-3 text-left">
            <p className="text-xs text-[#e87461] font-mono break-all leading-normal">
              {error.message}
            </p>
          </div>
        )}

        {/* Action buttons */}
        <div className="flex items-center justify-center gap-3 pt-2">
          <button
            onClick={reset}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#f4a574] to-[#e87461] hover:shadow-[0_0_15px_rgba(244,165,116,0.35)] text-[#0d0a08] text-xs font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer"
          >
            <RefreshCw size={13} strokeWidth={2.5} />
            Try again
          </button>
          <Link
            href="/"
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-white/5 hover:border-white/10 text-[#c4b5a8] hover:text-[#faf5f0] text-xs font-bold uppercase tracking-wider transition-all duration-200 bg-white/2"
          >
            <Home size={13} strokeWidth={2.5} />
            Go home
          </Link>
        </div>

        {/* Digest */}
        {error.digest && (
          <p className="text-[10px] text-[#8a7a6d] font-mono select-none">
            Error Signature: {error.digest}
          </p>
        )}
      </motion.div>
    </div>
  );
}
