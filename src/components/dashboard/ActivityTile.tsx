"use client";

import { motion } from "framer-motion";
import { BentoTile } from "@/components/ui/BentoTile";
import { generateActivityData } from "@/lib/utils";
import { useMemo, useState, useEffect } from "react";
import { TrendingUp } from "lucide-react";

function getIntensityStyle(count: number): string {
  if (count === 0) return "bg-[#1e1512] border border-white/2";
  if (count <= 2) return "bg-[#f4a574]/20 border border-[#f4a574]/5";
  if (count <= 4) return "bg-[#f4a574]/45 border border-[#f4a574]/10";
  if (count <= 6) return "bg-[#e87461]/70 border border-[#e87461]/15";
  return "bg-[#e87461] border border-[#e87461]/20 shadow-[0_0_8px_rgba(232,116,97,0.4)]";
}

const WEEKS = 12;
const DAYS_PER_WEEK = 7;
const DAY_LABELS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function ActivityTile({ index = 0 }: ActivityTileProps) {
  const [activityData, setActivityData] = useState<number[]>([]);

  useEffect(() => {
    setActivityData(generateActivityData());
  }, []);

  const data = useMemo(() => {
    return activityData.length > 0 ? activityData : Array(WEEKS * DAYS_PER_WEEK).fill(0);
  }, [activityData]);

  const totalContributions = useMemo(() => data.reduce((a, b) => a + b, 0), [data]);
  const [hoveredCell, setHoveredCell] = useState<{ count: number; dayIndex: number; weekIndex: number } | null>(null);

  // Compute current streak
  const currentStreak = useMemo(() => {
    let streak = 0;
    for (let i = data.length - 1; i >= 0; i--) {
      if (data[i] > 0) streak++;
      else break;
    }
    return streak;
  }, [data]);

  // Compute longest streak
  const longestStreak = useMemo(() => {
    let longest = 0;
    let tempStreak = 0;
    for (const val of data) {
      if (val > 0) {
        tempStreak++;
        longest = Math.max(longest, tempStreak);
      } else {
        tempStreak = 0;
      }
    }
    return longest;
  }, [data]);

  // Helper to determine day string
  const getDayLabel = (dayIndex: number) => {
    return DAY_LABELS[dayIndex] || "Day";
  };

  return (
    <BentoTile
      className="col-span-full md:col-span-2 p-6 flex flex-col justify-between"
      index={index}
    >
      <div>
        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="text-sm font-bold text-[#faf5f0] flex items-center gap-2">
              <TrendingUp size={15} className="text-[#f4a574] drop-shadow-[0_0_5px_rgba(244,165,116,0.3)]" />
              Learning Activity
            </h2>
            <p className="text-xs text-[#8a7a6d] font-medium mt-0.5">Last 12 weeks activity log</p>
          </div>
          <div className="flex items-center gap-1.5 text-[10px] text-[#8a7a6d] font-semibold bg-white/2 px-2.5 py-1 rounded-lg border border-white/5">
            <span>Less</span>
            {[0, 2, 4, 6, 8].map((level) => (
              <div
                key={level}
                className={`w-2.5 h-2.5 rounded-sm ${getIntensityStyle(level)}`}
              />
            ))}
            <span>More</span>
          </div>
        </div>

        {/* Activity graph container */}
        <div className="overflow-x-auto select-none py-2">
          <div className="flex flex-col gap-1" style={{ minWidth: "fit-content" }}>
            
            {/* Month labels row */}
            <div className="flex mb-1 text-[9px] text-[#8a7a6d] font-bold" style={{ paddingLeft: "32px" }}>
              <span className="w-16">Mar</span>
              <span className="w-16">Apr</span>
              <span className="w-16">May</span>
            </div>

            <div className="flex gap-1">
              {/* Day labels column */}
              <div className="flex flex-col gap-1 mr-1">
                {DAY_LABELS.map((label, i) => (
                  <div
                    key={label}
                    className="w-7 h-3 flex items-center justify-end pr-1.5"
                  >
                    <span className="text-[9px] text-[#8a7a6d] font-bold">
                      {i % 2 !== 0 ? label : ""}
                    </span>
                  </div>
                ))}
              </div>

              {/* Week columns */}
              {Array.from({ length: WEEKS }).map((_, weekIndex) => (
                <div key={weekIndex} className="flex flex-col gap-1">
                  {Array.from({ length: DAYS_PER_WEEK }).map((_, dayIndex) => {
                    const dataIndex = weekIndex * DAYS_PER_WEEK + dayIndex;
                    const count = data[dataIndex] ?? 0;

                    return (
                      <motion.div
                        key={dayIndex}
                        className={`w-3 h-3 rounded-[3px] ${getIntensityStyle(count)} cursor-pointer relative`}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{
                          delay: (weekIndex * DAYS_PER_WEEK + dayIndex) * 0.003,
                          type: "spring",
                          stiffness: 300,
                          damping: 20,
                        }}
                        whileHover={{
                          scale: 1.4,
                          backgroundColor: count > 4 ? "#e87461" : "#f4a574",
                          borderColor: "rgba(255,255,255,0.25)",
                          zIndex: 20,
                        }}
                        onMouseEnter={() => setHoveredCell({ count, dayIndex, weekIndex })}
                        onMouseLeave={() => setHoveredCell(null)}
                      />
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Live dynamic HUD description for hover states */}
        <div className="h-6 flex items-center mt-2.5 pl-8 text-xs text-[#8a7a6d] font-medium">
          {hoveredCell ? (
            <motion.p
              initial={{ opacity: 0, y: 3 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-[#faf5f0]"
            >
              <span className="font-bold text-[#f4a574]">{hoveredCell.count}</span> learning contribution{hoveredCell.count !== 1 ? "s" : ""} on {getDayLabel(hoveredCell.dayIndex)}, Week {hoveredCell.weekIndex + 1}
            </motion.p>
          ) : (
            <p className="opacity-70">Hover over the tiles to see contribution details</p>
          )}
        </div>
      </div>

      {/* Stats row */}
      <div className="flex items-center gap-6 mt-4 pt-4 border-t border-white/5">
        <div>
          <p className="text-xl font-extrabold text-[#faf5f0] font-mono leading-none tracking-tight">
            {totalContributions}
          </p>
          <p className="text-[10px] text-[#8a7a6d] font-semibold mt-1">Total Contributions</p>
        </div>
        <div className="w-px h-8 bg-white/5" />
        <div>
          <p className="text-xl font-extrabold text-[#faf5f0] font-mono leading-none tracking-tight">
            {currentStreak}
          </p>
          <p className="text-[10px] text-[#8a7a6d] font-semibold mt-1">Current Streak</p>
        </div>
        <div className="w-px h-8 bg-white/5" />
        <div>
          <p className="text-xl font-extrabold text-[#faf5f0] font-mono leading-none tracking-tight">
            {longestStreak}
          </p>
          <p className="text-[10px] text-[#8a7a6d] font-semibold mt-1">Longest Streak</p>
        </div>
      </div>
    </BentoTile>
  );
}

interface ActivityTileProps {
  index?: number;
}
