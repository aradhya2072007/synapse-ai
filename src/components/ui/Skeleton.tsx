"use client";

import { motion } from "framer-motion";

interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className = "" }: SkeletonProps) {
  return (
    <motion.div
      className={`rounded-lg bg-[#221815] relative overflow-hidden ${className}`}
      animate={{ opacity: [0.45, 0.7, 0.45] }}
      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
    >
      <div className="shimmer absolute inset-0" />
    </motion.div>
  );
}

export function SkeletonCard({ className = "" }: SkeletonProps) {
  return (
    <article
      className={`rounded-2xl border border-white/5 bg-[#16100e]/50 backdrop-blur-md p-6 flex flex-col gap-5 ${className}`}
    >
      <div className="flex items-start justify-between">
        <Skeleton className="w-11 h-11 rounded-xl" />
        <Skeleton className="w-16 h-5 rounded-lg" />
      </div>
      <div className="flex-1 space-y-2.5">
        <Skeleton className="w-3/4 h-5 rounded" />
        <Skeleton className="w-1/2 h-3.5 rounded" />
      </div>
      <div className="space-y-2 pt-2 border-t border-white/5">
        <div className="flex justify-between">
          <Skeleton className="w-16 h-3 rounded" />
          <Skeleton className="w-8 h-3 rounded" />
        </div>
        <Skeleton className="w-full h-2 rounded-full" />
      </div>
    </article>
  );
}

export function SkeletonHero() {
  return (
    <article className="rounded-2xl border border-white/5 bg-[#16100e]/50 backdrop-blur-md p-8 col-span-full lg:col-span-2">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="flex-1 space-y-3">
          <Skeleton className="w-32 h-4 rounded" />
          <Skeleton className="w-72 h-9 rounded" />
          <Skeleton className="w-56 h-4 rounded" />
        </div>
        <div className="flex items-center gap-4 p-5 rounded-2xl border border-white/5 bg-[#1a1210]/60">
          <Skeleton className="w-12 h-12 rounded-xl" />
          <div className="space-y-2">
            <Skeleton className="w-8 h-6 rounded" />
            <Skeleton className="w-20 h-3.5 rounded" />
          </div>
        </div>
      </div>
    </article>
  );
}

export function SkeletonActivity() {
  return (
    <article className="rounded-2xl border border-white/5 bg-[#16100e]/50 backdrop-blur-md p-6 col-span-full md:col-span-2">
      <div className="space-y-4">
        <Skeleton className="w-40 h-5 rounded" />
        <Skeleton className="w-56 h-3.5 rounded" />
        <div className="flex gap-1 flex-wrap pt-2">
          {Array.from({ length: 84 }).map((_, i) => (
            <Skeleton key={i} className="w-3 h-3 rounded-[3px]" />
          ))}
        </div>
      </div>
    </article>
  );
}
