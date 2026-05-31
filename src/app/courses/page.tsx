import { Suspense } from "react";
import { getCourses } from "@/lib/supabase/server";
import { CourseTile } from "@/components/dashboard/CourseTile";
import { BentoGrid } from "@/components/dashboard/BentoGrid";
import { BentoTile } from "@/components/ui/BentoTile";
import { SkeletonCard } from "@/components/ui/Skeleton";
import { PageTransition } from "@/components/ui/PageTransition";
import { BookOpen } from "lucide-react";
import type { Course } from "@/types/database";

// This route uses cookies() via getCourses() — must be dynamic
export const dynamic = "force-dynamic";

export const metadata = {
  title: "Courses",
  description: "Browse and continue your neural-accelerated learning paths on SynapseAI.",
};


async function CourseGrid() {
  const { data: courses } = await getCourses();

  return (
    <BentoGrid>
      {courses.map((course: Course, index: number) => (
        <CourseTile key={course.id} course={course} index={index} />
      ))}
    </BentoGrid>
  );
}

function CourseGridFallback() {
  return (
    <BentoGrid>
      {Array.from({ length: 4 }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </BentoGrid>
  );
}

export default function CoursesPage() {
  return (
    <PageTransition>
      <main className="flex-1 p-4 md:p-6 lg:p-8 pb-24 md:pb-8" aria-label="Courses list">
        <div className="space-y-6 max-w-6xl mx-auto">
          {/* Header Banner Tile */}
          <BentoTile className="p-8" index={0}>
            <div className="flex items-center gap-3.5 mb-2.5">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#f4a574]/15 to-[#e87461]/15 border border-[#f4a574]/20 flex items-center justify-center shadow-md">
                <BookOpen size={20} className="text-[#f4a574]" />
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-gradient-warm leading-none tracking-tight">
                My Learning Courses
              </h1>
            </div>
            <p className="text-sm text-[#8a7a6d] font-medium max-w-xl">
              Access your neural-accelerated learning paths. Click any active course module to resume SynapseAI training models.
            </p>
          </BentoTile>

          {/* Courses Bento List */}
          <Suspense fallback={<CourseGridFallback />}>
            <CourseGrid />
          </Suspense>
        </div>
      </main>
    </PageTransition>
  );
}
