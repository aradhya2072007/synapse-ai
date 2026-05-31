import { BentoTile } from "@/components/ui/BentoTile";
import { BentoGrid } from "@/components/dashboard/BentoGrid";
import { PageTransition } from "@/components/ui/PageTransition";
import { Settings, User, Database, Sparkles } from "lucide-react";

export const metadata = {
  title: "Settings",
  description: "Configure your SynapseAI profile, theme preferences, and database integrations.",
};


export default function SettingsPage() {
  return (
    <PageTransition>
      <main className="flex-1 p-4 md:p-6 lg:p-8 pb-24 md:pb-8" aria-label="Settings panel">
        <div className="space-y-6 max-w-6xl mx-auto">
          {/* Header Banner Tile */}
          <BentoTile className="p-8" index={0}>
            <div className="flex items-center gap-3.5 mb-2.5">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#f4a574]/15 to-[#e87461]/15 border border-[#f4a574]/20 flex items-center justify-center shadow-md">
                <Settings size={20} className="text-[#f4a574]" />
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-gradient-warm leading-none tracking-tight">
                System Settings
              </h1>
            </div>
            <p className="text-sm text-[#8a7a6d] font-medium max-w-xl">
              Configure your profile settings, look-and-feel preferences, and database configurations.
            </p>
          </BentoTile>

          <BentoGrid>
            {/* User Profile Settings Card */}
            <BentoTile className="p-6 flex flex-col gap-4" index={1}>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#f4a574]/10 flex items-center justify-center text-[#f4a574]">
                  <User size={18} />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#faf5f0]">User Profile</h3>
                  <p className="text-[10px] text-[#8a7a6d] font-semibold uppercase tracking-wider">Account Identity</p>
                </div>
              </div>
              <div className="space-y-3 pt-2">
                <div>
                  <label className="text-[10px] text-[#8a7a6d] font-bold uppercase tracking-wider block mb-1">Full Name</label>
                  <input
                    type="text"
                    defaultValue="Aradhya Tiwari"
                    disabled
                    className="w-full bg-[#1a1210]/50 border border-white/5 rounded-xl px-3 py-2 text-xs text-[#c4b5a8] outline-none cursor-not-allowed"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-[#8a7a6d] font-bold uppercase tracking-wider block mb-1">Email Address</label>
                  <input
                    type="email"
                    defaultValue="aradhya@synapse.ai"
                    disabled
                    className="w-full bg-[#1a1210]/50 border border-white/5 rounded-xl px-3 py-2 text-xs text-[#c4b5a8] outline-none cursor-not-allowed"
                  />
                </div>
              </div>
            </BentoTile>

            {/* Custom Theme Settings Card */}
            <BentoTile className="p-6 flex flex-col gap-4" index={2}>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#e87461]/10 flex items-center justify-center text-[#e87461]">
                  <Sparkles size={18} />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#faf5f0]">Aesthetic & Design</h3>
                  <p className="text-[10px] text-[#8a7a6d] font-semibold uppercase tracking-wider">Appearance</p>
                </div>
              </div>
              <div className="space-y-3 pt-2">
                <div className="flex items-center justify-between text-xs py-1">
                  <span className="text-[#c4b5a8] font-medium">Warm Peach Theme</span>
                  <span className="px-2.5 py-1 rounded-lg bg-[#f4a574]/10 border border-[#f4a574]/20 text-[10px] font-bold text-[#f4a574]">
                    Active
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs py-1 border-t border-white/5">
                  <span className="text-[#c4b5a8] font-medium">Atmospheric Glassmorphism</span>
                  <span className="px-2.5 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-[10px] font-bold text-emerald-400">
                    Enabled
                  </span>
                </div>
              </div>
            </BentoTile>

            {/* Database / Dev Settings Card */}
            <BentoTile className="p-6 flex flex-col gap-4" index={3}>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#c8956c]/10 flex items-center justify-center text-[#c8956c]">
                  <Database size={18} />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#faf5f0]">Supabase API</h3>
                  <p className="text-[10px] text-[#8a7a6d] font-semibold uppercase tracking-wider">Integrations</p>
                </div>
              </div>
              <div className="space-y-3 pt-2">
                <div className="flex items-center justify-between text-xs py-1">
                  <span className="text-[#c4b5a8] font-medium">Connection State</span>
                  <span className="px-2.5 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-[10px] font-bold text-emerald-400">
                    Connected
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs py-1 border-t border-white/5">
                  <span className="text-[#c4b5a8] font-medium">Security Policies (RLS)</span>
                  <span className="px-2.5 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-[10px] font-bold text-emerald-400">
                    Enforced
                  </span>
                </div>
              </div>
            </BentoTile>
          </BentoGrid>
        </div>
      </main>
    </PageTransition>
  );
}
