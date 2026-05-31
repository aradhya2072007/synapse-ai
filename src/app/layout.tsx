import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { SidebarShell } from "@/components/dashboard/SidebarShell";
import { PremiumBackground } from "@/components/ui/PremiumBackground";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: {
    default: "SynapseAI — Neural-Accelerated Learning Grid",
    template: "%s | SynapseAI",
  },
  description:
    "A premium, animated education platform with Supabase-powered course tracking, glassmorphic bento grid UI, and hardware-accelerated Framer Motion interactions.",
  keywords: ["learning", "dashboard", "education", "courses", "progress", "AI", "supabase"],
  authors: [{ name: "Aradhya Tiwari" }],
  creator: "Aradhya Tiwari",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "SynapseAI — Neural-Accelerated Learning Grid",
    description: "A premium animated education platform with Supabase-powered course tracking.",
    siteName: "SynapseAI",
  },
  twitter: {
    card: "summary_large_image",
    title: "SynapseAI — Neural-Accelerated Learning Grid",
    description: "A premium animated education platform with Supabase-powered course tracking.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#0d0a08",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`dark ${inter.variable}`}>
      <body className="min-h-screen overflow-x-hidden antialiased bg-[#0d0a08]">
        {/* Skip to main content — keyboard accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-1/2 focus:-translate-x-1/2 focus:z-[9999] focus:px-5 focus:py-2.5 focus:rounded-xl focus:bg-[#f4a574] focus:text-[#0d0a08] focus:font-bold focus:text-sm focus:shadow-lg focus:outline-none"
        >
          Skip to main content
        </a>

        {/* Fixed ambient background — pointer-events-none, never intercepts clicks */}
        <PremiumBackground />

        {/* SidebarShell lifts collapse state so content margin stays in sync */}
        <SidebarShell>
          <div id="main-content" tabIndex={-1} className="outline-none">
            {children}
          </div>
        </SidebarShell>
      </body>
    </html>
  );
}
