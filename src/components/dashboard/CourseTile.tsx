"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { BentoTile } from "@/components/ui/BentoTile";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { DynamicIcon } from "@/components/icons/DynamicIcon";
import type { Course } from "@/types/database";

// Warm gradient pairs for the icon backgrounds
const iconGradients = [
  "from-[#f4a574]/15 to-[#e87461]/15 border-[#f4a574]/20 shadow-[0_0_10px_rgba(244,165,116,0.1)]",
  "from-[#c8956c]/15 to-[#f4a574]/15 border-[#c8956c]/20 shadow-[0_0_10px_rgba(200,149,108,0.1)]",
  "from-[#e87461]/15 to-[#c8956c]/15 border-[#e87461]/20 shadow-[0_0_10px_rgba(232,116,97,0.1)]",
  "from-[#e0cdb3]/15 to-[#f4a574]/15 border-[#e0cdb3]/20 shadow-[0_0_10px_rgba(224,205,179,0.1)]",
];

const iconColors = [
  "text-[#f4a574]",
  "text-[#c8956c]",
  "text-[#e87461]",
  "text-[#e0cdb3]",
];

interface CourseTileProps {
  course: Course;
  index: number;
}

export function CourseTile({ course, index }: CourseTileProps) {
  const gradientIdx = index % iconGradients.length;

  return (
    <BentoTile className="p-6 flex flex-col gap-5" index={index}>
      {/* Header row */}
      <div className="flex items-start justify-between">
        <div
          className={`w-11 h-11 rounded-xl bg-gradient-to-br ${iconGradients[gradientIdx]} border flex items-center justify-center flex-shrink-0`}
        >
          <DynamicIcon
            name={course.icon_name}
            size={18}
            className={iconColors[gradientIdx]}
          />
        </div>
        <motion.span
          className="text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-lg bg-[#1a1210] text-[#c4b5a8] border border-white/5 shadow-sm"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: index * 0.07 + 0.25, type: "spring", stiffness: 300, damping: 20 }}
        >
          {course.progress}% done
        </motion.span>
      </div>

      {/* Course title & metadata */}
      <div className="flex-1 min-h-[50px]">
        <h2 className="text-sm font-bold text-[#faf5f0] leading-snug mb-1.5 hover:text-[#f4a574] transition-colors duration-200">
          {course.title}
        </h2>
        <p className="text-xs text-[#8a7a6d] font-medium">Continue where you left off</p>
      </div>

      {/* Progress bar */}
      <ProgressBar progress={course.progress} showLabel={true} />

      {/* CTA */}
      <div className="pt-2 border-t border-white/5">
        <motion.button
          className="flex items-center gap-2 text-xs font-semibold text-[#f4a574] hover:text-[#faf5f0] transition-colors duration-250 group cursor-pointer"
          whileHover={{ x: 3 }}
          transition={{ type: "spring", stiffness: 400, damping: 20 }}
        >
          Continue learning
          <ArrowRight
            size={12}
            className="transition-transform duration-250 group-hover:translate-x-0.5"
          />
        </motion.button>
      </div>
    </BentoTile>
  );
}
