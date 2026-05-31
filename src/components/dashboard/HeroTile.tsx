"use client";

import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect, useState, useRef } from "react";
import { Flame, Trophy, Clock } from "lucide-react";
import { BentoTile } from "@/components/ui/BentoTile";
import { getGreeting } from "@/lib/utils";

interface HeroTileProps {
  name?: string;
  streak?: number;
  index?: number;
}

// Sub-component for animating number values when loaded
function AnimatedNumber({ value }: { value: number }) {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));

  useEffect(() => {
    const controls = animate(count, value, {
      duration: 1.8,
      ease: [0.16, 1, 0.3, 1], // easeOutExpo
    });
    return controls.stop;
  }, [value, count]);

  return <motion.span>{rounded}</motion.span>;
}

export function HeroTile({
  name = "Alex",
  streak = 12,
  index = 0,
}: HeroTileProps) {
  const greeting = getGreeting();
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Mouse coordinates for Vercel-like hover spotlight
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  return (
    <BentoTile
      className="col-span-full lg:col-span-2 p-8 min-h-[220px] overflow-hidden"
      index={index}
    >
      <div 
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="relative w-full h-full flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
      >
        {/* Subtle mesh background grid details inside the hero */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#f4a574]/4 to-transparent opacity-40 pointer-events-none z-0" />

        {/* Floating Accent Particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
          {Array.from({ length: 4 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full bg-[#f4a574]/15 blur-[0.5px]"
              style={{
                width: i % 2 === 0 ? 5 : 3,
                height: i % 2 === 0 ? 5 : 3,
                left: `${15 + i * 22}%`,
                top: `${20 + (i % 3) * 25}%`,
              }}
              animate={{
                y: [0, -12, 0],
                opacity: [0.25, 0.75, 0.25],
              }}
              transition={{
                duration: 6 + i * 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>

        {/* Dynamic Vercel/Linear Mouse Follow Spotlight */}
        <motion.div
          className="absolute -inset-8 pointer-events-none z-0 rounded-2xl transition-opacity duration-300"
          style={{
            opacity: isHovered ? 1 : 0,
            background: useTransform(
              [mouseX, mouseY],
              ([x, y]) => `radial-gradient(350px circle at ${x}px ${y}px, rgba(244, 165, 116, 0.08), transparent 80%)`
            ),
          }}
        />

        {/* Greeting text */}
        <div className="flex-1 min-w-0 relative z-10">
          <motion.p
            className="text-xs font-semibold uppercase tracking-wider text-[#8a7a6d] mb-1.5"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.07 + 0.15 }}
          >
            {greeting} 👋
          </motion.p>
          <motion.h1
            className="text-3xl sm:text-4xl font-extrabold text-[#faf5f0] mb-2 tracking-tight leading-none"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.07 + 0.25, type: "spring", stiffness: 300, damping: 25 }}
          >
            Welcome back,{" "}
            <span className="text-gradient-warm drop-shadow-[0_2px_10px_rgba(244,165,116,0.15)]">{name}</span>
          </motion.h1>
          <motion.p
            className="text-sm text-[#8a7a6d] font-medium"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: index * 0.07 + 0.35 }}
          >
            Ready to continue your learning journey?
          </motion.p>

          {/* Quick stats row */}
          <motion.div
            className="flex items-center gap-4 mt-6"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.07 + 0.45 }}
          >
            <div className="flex items-center gap-2 text-xs text-[#c4b5a8] font-medium bg-white/3 border border-white/5 rounded-lg px-2.5 py-1.5 backdrop-blur-sm">
              <Clock size={13} className="text-[#f4a574]" />
              <span>
                <AnimatedNumber value={12} /> hours this week
              </span>
            </div>
            <div className="w-px h-3 bg-white/10" />
            <div className="flex items-center gap-2 text-xs text-[#c4b5a8] font-medium bg-white/3 border border-white/5 rounded-lg px-2.5 py-1.5 backdrop-blur-sm">
              <Trophy size={13} className="text-[#c8956c]" />
              <span>
                <AnimatedNumber value={3} /> courses completed
              </span>
            </div>
          </motion.div>
        </div>

        {/* Streak card */}
        <motion.div
          className="flex-shrink-0 flex items-center gap-4 p-5 rounded-2xl border border-white/5 bg-[#1a1210]/60 backdrop-blur-md relative z-10 shadow-lg"
          initial={{ opacity: 0, scale: 0.9, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{
            delay: index * 0.07 + 0.3,
            type: "spring",
            stiffness: 300,
            damping: 20,
          }}
          whileHover={{ 
            borderColor: "rgba(244,165,116,0.3)",
            y: -1,
            boxShadow: "0 8px 24px rgba(0,0,0,0.3), 0 0 15px rgba(244,165,116,0.05)"
          }}
        >
          <div className="relative">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#f4a574]/15 to-[#e87461]/15 border border-[#f4a574]/20 flex items-center justify-center">
              <Flame size={22} className="text-[#f4a574] drop-shadow-[0_0_8px_rgba(244,165,116,0.5)]" strokeWidth={2} />
            </div>
            <motion.div
              className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#f4a574]/20"
              animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0, 0.5] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>
          <div>
            <div className="text-3xl font-extrabold text-[#faf5f0] font-mono leading-none tracking-tight">
              <AnimatedNumber value={streak} />
            </div>
            <p className="text-xs font-semibold text-[#c4b5a8] mt-1.5">Day Streak</p>
            <p className="text-[10px] text-[#8a7a6d] font-medium">Keep it going!</p>
          </div>
        </motion.div>
      </div>
    </BentoTile>
  );
}
