"use client";

import { motion } from "framer-motion";
import { useState, type ReactNode } from "react";

interface BentoTileProps {
  children: ReactNode;
  className?: string;
  index?: number;
}

export function BentoTile({
  children,
  className = "",
  index = 0,
}: BentoTileProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.article
      className={`relative rounded-2xl overflow-hidden glass-card noise-overlay ${className}`}
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 28,
        delay: index * 0.07,
      }}
      whileHover={{
        scale: 1.012,
        y: -2,
        borderColor: "rgba(244, 165, 116, 0.25)",
        boxShadow:
          "0 12px 40px rgba(0, 0, 0, 0.5), 0 0 25px rgba(244, 165, 116, 0.08)",
        transition: {
          type: "spring",
          stiffness: 300,
          damping: 18,
        },
      }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      style={{ transformOrigin: "center center" }}
    >
      {/* Top highlight reflection edge */}
      <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent pointer-events-none z-10" />

      {/* Subtle warm base card gradient */}
      <div className="absolute inset-0 card-gradient pointer-events-none z-0" />

      {/* Hover glow background overlay */}
      <motion.div
        className="absolute inset-0 rounded-2xl pointer-events-none z-0"
        animate={{
          opacity: isHovered ? 1 : 0,
          background: isHovered
            ? "linear-gradient(135deg, rgba(244,165,116,0.06) 0%, rgba(232,116,97,0.03) 50%, rgba(200,149,108,0.02) 100%)"
            : "transparent",
        }}
        transition={{ duration: 0.3 }}
      />

      {/* Content */}
      <div className="relative z-10 h-full">{children}</div>
    </motion.article>
  );
}
