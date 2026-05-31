import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import type { Database, Course } from "@/types/database";

// ─────────────────────────────────────────────────────────────
// Environment-variable guard
// ─────────────────────────────────────────────────────────────

/** Returns true only when both Supabase env vars are non-empty strings. */
export function isSupabaseConfigured(): boolean {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  return Boolean(url && url.length > 0 && key && key.length > 0);
}

// ─────────────────────────────────────────────────────────────
// Mock data — used when Supabase is not configured
// ─────────────────────────────────────────────────────────────

export const MOCK_COURSES: Course[] = [
  {
    id: "1",
    title: "Advanced React Patterns",
    progress: 75,
    icon_name: "Code2",
    created_at: new Date().toISOString(),
  },
  {
    id: "2",
    title: "Next.js Mastery",
    progress: 48,
    icon_name: "Rocket",
    created_at: new Date().toISOString(),
  },
  {
    id: "3",
    title: "AI Engineering",
    progress: 92,
    icon_name: "Brain",
    created_at: new Date().toISOString(),
  },
  {
    id: "4",
    title: "System Design",
    progress: 63,
    icon_name: "Network",
    created_at: new Date().toISOString(),
  },
];

// ─────────────────────────────────────────────────────────────
// Supabase client — only created when env vars are present
// ─────────────────────────────────────────────────────────────

async function createServerSupabaseClient() {
  const cookieStore = await cookies();

  return createServerClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL as string,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY as string,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            );
          } catch {
            // Called from a Server Component — safe to ignore.
          }
        },
      },
    }
  );
}

// ─────────────────────────────────────────────────────────────
// getCourses — safe, never throws
// ─────────────────────────────────────────────────────────────

export type CoursesResult =
  | { data: Course[]; usingMock: false }
  | { data: Course[]; usingMock: true };

/**
 * Fetches courses from Supabase when credentials are available.
 * Falls back to MOCK_COURSES silently when they are not.
 * Never throws — always returns a CoursesResult.
 */
export async function getCourses(): Promise<CoursesResult> {
  // ── No credentials → return mock data immediately ──────────
  if (!isSupabaseConfigured()) {
    return { data: MOCK_COURSES, usingMock: true };
  }

  // ── Credentials present → try real fetch ───────────────────
  try {
    const supabase = await createServerSupabaseClient();

    const { data, error } = await supabase
      .from("courses")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.warn("[SynapseAI] Supabase query error:", error.message);
      return { data: [], usingMock: false };
    }

    return { data: data ?? [], usingMock: false };
  } catch (err) {
    console.warn("[SynapseAI] Supabase connection failed:", err);
    return { data: [], usingMock: false };
  }
}
