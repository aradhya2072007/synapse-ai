"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

interface ProgressBarProps {
  progress: number;
  className?: string;
  showLabel?: boolean;
}

export function ProgressBar({
  progress,
  className = "",
  showLabel = true,
}: ProgressBarProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  const clamped = Math.min(Math.max(progress, 0), 100);

  return (
    <div ref={ref} className={`space-y-1.5 ${className}`}>
      {showLabel && (
        <div className="flex items-center justify-between text-xs">
          <span className="text-[#c4b5a8]">Progress</span>
          <motion.span
            className="text-[#f4a574] font-semibold font-mono"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ delay: 0.4, duration: 0.4 }}
          >
            {clamped}%
          </motion.span>
        </div>
      )}
      <div className="relative h-2 w-full rounded-full bg-[#1a1210] border border-white/5 overflow-hidden">
        {/* Glow track */}
        <motion.div
          className="absolute inset-y-0 left-0 rounded-full overflow-hidden"
          style={{
            background:
              "linear-gradient(90deg, #f4a574 0%, #e87461 60%, #c8956c 100%)",
            boxShadow: "0 0 10px rgba(244, 165, 116, 0.4)",
          }}
          initial={{ width: "0%" }}
          animate={isInView ? { width: `${clamped}%` } : { width: "0%" }}
          transition={{
            type: "spring",
            stiffness: 60,
            damping: 15,
            delay: 0.25,
          }}
        >
          {/* Animated shimmer reflection within the fill */}
          <motion.div
            className="absolute inset-0 w-full h-full bg-[linear-gradient(90deg,transparent_0%,rgba(255,255,255,0.25)_50%,transparent_100%)]"
            animate={{
              x: ["-100%", "100%"],
            }}
            transition={{
              duration: 2.2,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        </motion.div>
      </div>
    </div>
  );
}
