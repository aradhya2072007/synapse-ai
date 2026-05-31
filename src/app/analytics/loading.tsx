import { BentoGrid } from "@/components/dashboard/BentoGrid";
import { Skeleton, SkeletonActivity } from "@/components/ui/Skeleton";

export default function AnalyticsLoading() {
  return (
    <main className="p-4 md:p-6 lg:p-8 pb-24 md:pb-8" aria-label="Loading analytics">
      <div className="space-y-6 max-w-6xl mx-auto">
        {/* Header skeleton */}
        <article className="rounded-2xl border border-white/5 bg-[#16100e]/50 backdrop-blur-md p-8">
          <div className="flex items-center gap-3.5 mb-3">
            <Skeleton className="w-11 h-11 rounded-xl" />
            <Skeleton className="w-56 h-8 rounded-lg" />
          </div>
          <Skeleton className="w-96 h-4 rounded" />
        </article>

        {/* Metrics cards skeleton */}
        <BentoGrid>
          {Array.from({ length: 3 }).map((_, i) => (
            <article
              key={i}
              className="rounded-2xl border border-white/5 bg-[#16100e]/50 backdrop-blur-md p-6 flex items-center gap-4"
            >
              <Skeleton className="w-10 h-10 rounded-xl flex-shrink-0" />
              <div className="space-y-2">
                <Skeleton className="w-20 h-3 rounded" />
                <Skeleton className="w-16 h-7 rounded" />
              </div>
            </article>
          ))}
        </BentoGrid>

        {/* Activity graph skeleton */}
        <SkeletonActivity />
      </div>
    </main>
  );
}
