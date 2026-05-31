"use client";

import { motion } from "framer-motion";

export function PremiumBackground() {
  return (
    <div className="fixed inset-0 -z-50 w-full h-full overflow-hidden bg-[#0d0a08] select-none pointer-events-none z-[-9999]">
      {/* Base radial ambient layer */}
      <div 
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(26,18,16,0.8)_0%,rgba(13,10,8,1)_100%)] pointer-events-none" 
        style={{ contentVisibility: "auto" }}
      />

      {/* Floating Blurred Gradient Orbs */}
      <div className="absolute inset-0 w-full h-full opacity-60 mix-blend-screen filter blur-[100px] md:blur-[140px] will-change-transform pointer-events-none">
        {/* Orb 1: Peach/Coral Warmth (Top-Left area) */}
        <motion.div
          className="absolute w-[300px] h-[300px] md:w-[500px] md:h-[500px] rounded-full bg-gradient-to-br from-[#f4a574]/18 to-[#e87461]/5 pointer-events-none"
          animate={{
            x: ["-20%", "30%", "-10%", "-20%"],
            y: ["-10%", "20%", "40%", "-10%"],
            scale: [1, 1.15, 0.9, 1],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{ willChange: "transform" }}
        />

        {/* Orb 2: Gold/Amber (Bottom-Right area) */}
        <motion.div
          className="absolute right-0 bottom-0 w-[250px] h-[250px] md:w-[450px] md:h-[450px] rounded-full bg-gradient-to-tr from-[#c8956c]/12 to-[#f4a574]/3 pointer-events-none"
          animate={{
            x: ["10%", "-30%", "20%", "10%"],
            y: ["20%", "-20%", "10%", "20%"],
            scale: [1, 0.85, 1.1, 1],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{ willChange: "transform" }}
        />

        {/* Orb 3: Coral Accent (Middle Center/Right area) */}
        <motion.div
          className="absolute top-1/4 right-1/4 w-[200px] h-[200px] md:w-[350px] md:h-[350px] rounded-full bg-gradient-to-r from-[#e87461]/10 to-[#1a1210]/5 pointer-events-none"
          animate={{
            x: ["0%", "40%", "-30%", "0%"],
            y: ["0%", "-40%", "20%", "0%"],
            scale: [1, 1.2, 0.8, 1],
          }}
          transition={{
            duration: 22,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{ willChange: "transform" }}
        />
      </div>

      {/* Subtle top-right warm glow spotlight */}
      <div 
        className="absolute top-0 right-0 w-[50%] h-[40%] bg-[radial-gradient(circle_at_top_right,rgba(244,165,116,0.06),transparent_70%)] pointer-events-none" 
        style={{ contentVisibility: "auto" }}
      />

      {/* Premium subtle grid pattern */}
      <div 
        className="absolute inset-0 bg-[linear-gradient(rgba(244,165,116,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(244,165,116,0.025)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black_60%,transparent_100%)] pointer-events-none"
        style={{ contentVisibility: "auto" }}
      />

      {/* Noise overlay texture */}
      <div 
        className="absolute inset-0 bg-repeat bg-[size:128px_128px] opacity-[0.035] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          contentVisibility: "auto",
        }}
      />

      {/* Subtle vignette border shade */}
      <div 
        className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,rgba(0,0,0,0.55)_100%)] pointer-events-none"
        style={{ contentVisibility: "auto" }}
      />
    </div>
  );
}
