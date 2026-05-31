import { Suspense } from "react";
import { getCourses } from "@/lib/supabase/server";
import { HeroTile } from "./HeroTile";
import { CourseTile } from "./CourseTile";
import { ActivityTile } from "./ActivityTile";
import { BentoGrid } from "./BentoGrid";
import {
  SkeletonCard,
  SkeletonHero,
  SkeletonActivity,
} from "@/components/ui/Skeleton";
import type { Course } from "@/types/database";

// ─────────────────────────────────────────────────────────────
// Async server component — fetches courses (never throws)
// ─────────────────────────────────────────────────────────────

async function CourseTiles() {
  const { data: courses } = await getCourses();

  return (
    <>
      {courses.map((course: Course, index: number) => (
        <CourseTile key={course.id} course={course} index={index + 2} />
      ))}
    </>
  );
}

// Skeleton fallback while streaming
function CourseTilesFallback() {
  return (
    <>
      {Array.from({ length: 4 }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </>
  );
}

// ─────────────────────────────────────────────────────────────
// DashboardContent — top-level server component
// ─────────────────────────────────────────────────────────────

export async function DashboardContent() {
  return (
    <main
      className="flex-1 p-4 md:p-6 lg:p-8 pb-24 md:pb-8"
      aria-label="Dashboard content"
    >
      <BentoGrid>
        {/* Hero tile */}
        <Suspense fallback={<SkeletonHero />}>
          <HeroTile name="Aradhya" streak={12} index={0} />
        </Suspense>

        {/* Dynamic course tiles — uses Supabase or mock data */}
        <Suspense fallback={<CourseTilesFallback />}>
          <CourseTiles />
        </Suspense>

        {/* Activity contribution graph */}
        <Suspense fallback={<SkeletonActivity />}>
          <ActivityTile index={1} />
        </Suspense>
      </BentoGrid>
    </main>
  );
}
