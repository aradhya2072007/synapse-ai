import { Suspense } from "react";
import { ActivityTile } from "@/components/dashboard/ActivityTile";
import { BentoTile } from "@/components/ui/BentoTile";
import { BentoGrid } from "@/components/dashboard/BentoGrid";
import { SkeletonActivity } from "@/components/ui/Skeleton";
import { PageTransition } from "@/components/ui/PageTransition";
import { BarChart3, Clock, Flame, GraduationCap } from "lucide-react";

export const metadata = {
  title: "Analytics",
  description: "Track your learning retention rates, streaks, and weekly performance on SynapseAI.",
};


export default function AnalyticsPage() {
  return (
    <PageTransition>
      <main className="flex-1 p-4 md:p-6 lg:p-8 pb-24 md:pb-8" aria-label="Analytics metrics">
        <div className="space-y-6 max-w-6xl mx-auto">
          {/* Header Banner Tile */}
          <BentoTile className="p-8" index={0}>
            <div className="flex items-center gap-3.5 mb-2.5">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#f4a574]/15 to-[#e87461]/15 border border-[#f4a574]/20 flex items-center justify-center shadow-md">
                <BarChart3 size={20} className="text-[#f4a574]" />
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-gradient-warm leading-none tracking-tight">
                Performance Analytics
              </h1>
            </div>
            <p className="text-sm text-[#8a7a6d] font-medium max-w-xl">
              Visualize your synapse node connections, neural learning retention rates, and weekly performance grids.
            </p>
          </BentoTile>

          {/* Quick Metrics Grid */}
          <BentoGrid>
            <BentoTile className="p-6 flex items-center gap-4" index={1}>
              <div className="w-10 h-10 rounded-xl bg-[#f4a574]/10 flex items-center justify-center text-[#f4a574]">
                <Clock size={20} />
              </div>
              <div>
                <h3 className="text-xs font-semibold text-[#8a7a6d] uppercase tracking-wider">Total Time</h3>
                <p className="text-2xl font-extrabold font-mono text-[#faf5f0] mt-1">124 hrs</p>
              </div>
            </BentoTile>

            <BentoTile className="p-6 flex items-center gap-4" index={2}>
              <div className="w-10 h-10 rounded-xl bg-[#e87461]/10 flex items-center justify-center text-[#e87461]">
                <Flame size={20} />
              </div>
              <div>
                <h3 className="text-xs font-semibold text-[#8a7a6d] uppercase tracking-wider">Retention rate</h3>
                <p className="text-2xl font-extrabold font-mono text-[#faf5f0] mt-1">87%</p>
              </div>
            </BentoTile>

            <BentoTile className="p-6 flex items-center gap-4" index={3}>
              <div className="w-10 h-10 rounded-xl bg-[#c8956c]/10 flex items-center justify-center text-[#c8956c]">
                <GraduationCap size={20} />
              </div>
              <div>
                <h3 className="text-xs font-semibold text-[#8a7a6d] uppercase tracking-wider">Completion rate</h3>
                <p className="text-2xl font-extrabold font-mono text-[#faf5f0] mt-1">75%</p>
              </div>
            </BentoTile>
          </BentoGrid>

          {/* Activity Graph Section */}
          <Suspense fallback={<SkeletonActivity />}>
            <ActivityTile index={4} />
          </Suspense>
        </div>
      </main>
    </PageTransition>
  );
}
