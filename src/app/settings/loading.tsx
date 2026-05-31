import { BentoGrid } from "@/components/dashboard/BentoGrid";
import { Skeleton } from "@/components/ui/Skeleton";

function SkeletonSettingsCard() {
  return (
    <article className="rounded-2xl border border-white/5 bg-[#16100e]/50 backdrop-blur-md p-6 flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <Skeleton className="w-10 h-10 rounded-xl flex-shrink-0" />
        <div className="space-y-2">
          <Skeleton className="w-28 h-4 rounded" />
          <Skeleton className="w-20 h-3 rounded" />
        </div>
      </div>
      <div className="space-y-3 pt-2 border-t border-white/5">
        <Skeleton className="w-full h-8 rounded-xl" />
        <Skeleton className="w-full h-8 rounded-xl" />
      </div>
    </article>
  );
}

export default function SettingsLoading() {
  return (
    <main className="p-4 md:p-6 lg:p-8 pb-24 md:pb-8" aria-label="Loading settings">
      <div className="space-y-6 max-w-6xl mx-auto">
        {/* Header skeleton */}
        <article className="rounded-2xl border border-white/5 bg-[#16100e]/50 backdrop-blur-md p-8">
          <div className="flex items-center gap-3.5 mb-3">
            <Skeleton className="w-11 h-11 rounded-xl" />
            <Skeleton className="w-44 h-8 rounded-lg" />
          </div>
          <Skeleton className="w-88 h-4 rounded" />
        </article>

        {/* Settings cards skeleton */}
        <BentoGrid>
          <SkeletonSettingsCard />
          <SkeletonSettingsCard />
          <SkeletonSettingsCard />
        </BentoGrid>
      </div>
    </main>
  );
}
