import { SkeletonHero, SkeletonCard, SkeletonActivity } from "@/components/ui/Skeleton";
import { BentoGrid } from "@/components/dashboard/BentoGrid";

export default function Loading() {
  return (
    <main className="p-4 md:p-6 lg:p-8" aria-label="Loading content grid">
      <BentoGrid>
        <SkeletonHero />
        {Array.from({ length: 4 }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
        <SkeletonActivity />
      </BentoGrid>
    </main>
  );
}
