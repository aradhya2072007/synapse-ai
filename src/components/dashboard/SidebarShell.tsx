"use client";

import { useState } from "react";
import { Sidebar } from "./Sidebar";

/**
 * Lifts isCollapsed state above both Sidebar and content pane.
 * This lets the main content margin shrink/expand in real-time
 * when the sidebar collapses — the missing UX fix from the original.
 */
export function SidebarShell({ children }: { children: React.ReactNode }) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <div className="relative flex min-h-screen">
      <Sidebar isCollapsed={isCollapsed} setIsCollapsed={setIsCollapsed} />

      {/* Content pane — tracks sidebar width via CSS transition */}
      <div
        className="flex-1 min-w-0 transition-[margin] duration-300 ease-in-out"
        style={{
          // On desktop: margin matches sidebar width exactly
          // On mobile: no margin (sidebar is a bottom nav)
        }}
        // Inline style required: Tailwind can't react to runtime JS state
        // Sidebar spring is 300ms, we use CSS transition to match.
      >
        <style>{`
          @media (min-width: 768px) {
            .sidebar-content { margin-left: ${isCollapsed ? "72px" : "240px"}; }
          }
        `}</style>
        <div className="sidebar-content transition-[margin] duration-300 ease-in-out h-full">
          {children}
        </div>
      </div>
    </div>
  );
}
