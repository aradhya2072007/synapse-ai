import { BentoGrid } from "@/components/dashboard/BentoGrid";
import { SkeletonCard, Skeleton } from "@/components/ui/Skeleton";

export default function CoursesLoading() {
  return (
    <main className="p-4 md:p-6 lg:p-8 pb-24 md:pb-8" aria-label="Loading courses">
      <div className="space-y-6 max-w-6xl mx-auto">
        {/* Header skeleton */}
        <article className="rounded-2xl border border-white/5 bg-[#16100e]/50 backdrop-blur-md p-8">
          <div className="flex items-center gap-3.5 mb-3">
            <Skeleton className="w-11 h-11 rounded-xl" />
            <Skeleton className="w-52 h-8 rounded-lg" />
          </div>
          <Skeleton className="w-80 h-4 rounded" />
        </article>

        {/* Course cards skeleton grid */}
        <BentoGrid>
          {Array.from({ length: 4 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </BentoGrid>
      </div>
    </main>
  );
}
