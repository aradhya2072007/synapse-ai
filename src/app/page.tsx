import { DashboardContent } from "@/components/dashboard/DashboardContent";
import { PageTransition } from "@/components/ui/PageTransition";

// This route uses cookies() via getCourses() — must be dynamic
export const dynamic = "force-dynamic";

export default function DashboardPage() {
  return (
    <PageTransition>
      <DashboardContent />
    </PageTransition>
  );
}
