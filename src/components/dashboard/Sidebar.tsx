"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  BookOpen,
  BarChart3,
  Settings,
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
  User,
  Zap,
} from "lucide-react";

interface NavItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  href: string;
}

const navItems: NavItem[] = [
  { id: "dashboard", label: "Dashboard", icon: Home, href: "/" },
  { id: "courses",   label: "Courses",   icon: BookOpen, href: "/courses" },
  { id: "analytics", label: "Analytics", icon: BarChart3, href: "/analytics" },
  { id: "settings",  label: "Settings",  icon: Settings, href: "/settings" },
];

interface SidebarProps {
  /** Collapse state lifted to SidebarShell so content margin stays in sync */
  isCollapsed: boolean;
  setIsCollapsed: (collapsed: boolean) => void;
}

export function Sidebar({ isCollapsed, setIsCollapsed }: SidebarProps) {
  const pathname = usePathname();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  return (
    <>
      {/* ── Mobile hamburger ────────────────────────────────────── */}
      <button
        className="md:hidden fixed top-4 left-4 z-50 p-2.5 rounded-xl border border-[#27272a] bg-[#09090b]/80 backdrop-blur-md text-[#c4b5a8] hover:text-[#faf5f0] hover:border-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f4a574]/60"
        onClick={() => setIsMobileOpen(!isMobileOpen)}
        aria-label={isMobileOpen ? "Close menu" : "Open menu"}
        aria-expanded={isMobileOpen}
        aria-controls="mobile-nav"
      >
        {isMobileOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* ── Mobile overlay backdrop ──────────────────────────────── */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            className="md:hidden fixed inset-0 z-30 bg-black/70 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsMobileOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* ── Mobile bottom nav (< 768px) ─────────────────────────── */}
      <nav
        id="mobile-nav"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 flex items-center justify-around border-t border-[#27272a] bg-[#09090b]/90 backdrop-blur-xl px-2 py-3"
        aria-label="Mobile navigation"
      >
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.id}
              href={item.href}
              onClick={() => setIsMobileOpen(false)}
              aria-current={isActive ? "page" : undefined}
              className={`relative flex flex-col items-center gap-1 px-4 py-1.5 rounded-xl text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f4a574]/60 ${
                isActive ? "text-[#f4a574]" : "text-[#8a7a6d] hover:text-[#faf5f0]"
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="mobile-nav-active"
                  className="absolute inset-0 rounded-xl bg-[#f4a574]/8 border border-[#f4a574]/15"
                />
              )}
              <Icon size={20} className="relative z-10" />
              <span className="relative z-10">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* ── Desktop sidebar ──────────────────────────────────────── */}
      <motion.aside
        className="hidden md:flex flex-col fixed left-0 top-0 h-full z-40 border-r border-[#27272a] bg-[#09090b]/90 backdrop-blur-md"
        animate={{ width: isCollapsed ? 72 : 240 }}
        transition={{ type: "spring", stiffness: 300, damping: 28 }}
        aria-label="Primary navigation"
      >
        {/* Logo */}
        <div className="flex items-center h-16 px-4 border-b border-[#27272a]">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#f4a574] to-[#e87461] flex items-center justify-center flex-shrink-0 shadow-[0_0_12px_rgba(244,165,116,0.2)]">
              <Zap size={16} className="text-[#0d0a08]" strokeWidth={2.5} />
            </div>
            <AnimatePresence mode="wait">
              {!isCollapsed && (
                <motion.span
                  key="logo-text"
                  className="text-sm font-extrabold text-[#faf5f0] truncate text-gradient-warm tracking-wide"
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -8 }}
                  transition={{ duration: 0.15 }}
                >
                  SynapseAI
                </motion.span>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Nav items */}
        <nav className="flex-1 px-3 py-4 space-y-1.5" aria-label="Main navigation">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.id}
                id={`nav-${item.id}`}
                href={item.href}
                title={isCollapsed ? item.label : undefined}
                className="relative w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-colors group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f4a574]/60 focus-visible:ring-offset-1 focus-visible:ring-offset-[#09090b]"
                aria-current={isActive ? "page" : undefined}
              >
                {/* Layout-animated active background */}
                {isActive && (
                  <motion.div
                    layoutId="sidebar-active-bg"
                    className="absolute inset-0 rounded-xl bg-[#f4a574]/12 border border-[#f4a574]/20 shadow-[0_0_15px_rgba(244,165,116,0.08),inset_0_1px_0_rgba(255,255,255,0.05)]"
                    transition={{ type: "spring", stiffness: 380, damping: 28 }}
                  />
                )}

                {/* Left glowing active indicator dot */}
                {isActive && (
                  <motion.div
                    layoutId="sidebar-active-dot"
                    className="absolute left-0 top-3 bottom-3 w-1 rounded-full bg-[#f4a574] shadow-[0_0_8px_#f4a574]"
                    transition={{ type: "spring", stiffness: 380, damping: 28 }}
                  />
                )}

                {/* Animated icon */}
                <motion.div
                  className="relative z-10 flex-shrink-0"
                  animate={{ scale: isActive ? 1.08 : 1 }}
                  whileHover={{ scale: 1.15, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 400, damping: 15 }}
                >
                  <Icon
                    size={18}
                    className={`transition-colors duration-200 ${
                      isActive
                        ? "text-[#f4a574] drop-shadow-[0_0_6px_rgba(244,165,116,0.3)]"
                        : "text-[#8a7a6d] group-hover:text-[#faf5f0]"
                    }`}
                  />
                </motion.div>

                {/* Label */}
                <AnimatePresence mode="wait">
                  {!isCollapsed && (
                    <motion.span
                      key={`label-${item.id}`}
                      className={`relative z-10 font-medium truncate transition-colors duration-200 ${
                        isActive ? "text-[#faf5f0]" : "text-[#c4b5a8] group-hover:text-[#faf5f0]"
                      }`}
                      initial={{ opacity: 0, x: -6 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -6 }}
                      transition={{ duration: 0.15 }}
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>
              </Link>
            );
          })}
        </nav>

        {/* User profile section */}
        <div className="px-3 pb-4 border-t border-[#27272a] pt-4 space-y-2">
          <div className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-white/3 transition-colors duration-200 group">
            <motion.div
              className="w-8 h-8 rounded-full bg-gradient-to-br from-[#f4a574] to-[#e87461] flex items-center justify-center flex-shrink-0 shadow-[0_0_8px_rgba(244,165,116,0.15)]"
              whileHover={{ scale: 1.08 }}
              transition={{ type: "spring", stiffness: 400, damping: 15 }}
              aria-hidden="true"
            >
              <User size={14} className="text-[#0d0a08]" strokeWidth={2.5} />
            </motion.div>
            <AnimatePresence mode="wait">
              {!isCollapsed && (
                <motion.div
                  key="user-info"
                  className="min-w-0"
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -6 }}
                  transition={{ duration: 0.15 }}
                >
                  <p className="text-xs font-semibold text-[#faf5f0] truncate group-hover:text-[#f4a574] transition-colors duration-200">
                    Aradhya Tiwari
                  </p>
                  <p className="text-[10px] text-[#8a7a6d] truncate">
                    Frontend Engineer
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Collapse / expand toggle */}
          <button
            className="w-full flex items-center justify-center p-2 rounded-xl text-[#8a7a6d] hover:text-[#faf5f0] hover:bg-white/5 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f4a574]/60"
            onClick={() => setIsCollapsed(!isCollapsed)}
            aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            aria-expanded={!isCollapsed}
          >
            {isCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
          </button>
        </div>
      </motion.aside>
    </>
  );
}
