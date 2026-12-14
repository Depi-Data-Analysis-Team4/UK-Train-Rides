"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, X } from "lucide-react";
import type { SciencePayload } from "@/data/projectData";
import { Header } from "@/components/ui/Header";
import { ScienceModal } from "@/components/ui/ScienceModal";
import { RailScrollTrack } from "@/components/motion/RailScrollTrack";
import { HeroSection } from "@/components/sections/HeroSection";
import { EtlSection } from "@/components/sections/EtlSection";
import { StarSchemaSection } from "@/components/sections/StarSchemaSection";
import { DaxSection } from "@/components/sections/DaxSection";
import { PagesShowcaseSection } from "@/components/sections/PagesShowcaseSection";
import { ForensicsSection } from "@/components/sections/ForensicsSection";
import { LiveDashboardSection } from "@/components/sections/LiveDashboardSection";
import { Footer } from "@/components/sections/Footer";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";
const DASHBOARD_URL = `${BASE_PATH}/dashboard/index.html`;

export default function HomePage() {
  const [activeScience, setActiveScience] = useState<SciencePayload | null>(null);
  const [dashboardModalOpen, setDashboardModalOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && dashboardModalOpen) {
        setDashboardModalOpen(false);
      }
    };
    if (dashboardModalOpen) {
      window.addEventListener("keydown", onKey);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [dashboardModalOpen]);

  return (
    <div className="relative min-h-screen overflow-x-clip">
      <Header onLaunchDashboard={() => setDashboardModalOpen(true)} />
      <RailScrollTrack />

      <main>
        <HeroSection
          onInspect={setActiveScience}
          onLaunchDashboard={() => setDashboardModalOpen(true)}
        />
        <EtlSection onInspect={setActiveScience} />
        <StarSchemaSection onInspect={setActiveScience} />
        <DaxSection onInspect={setActiveScience} />
        <PagesShowcaseSection
          onInspect={setActiveScience}
          onLaunchDashboard={() => setDashboardModalOpen(true)}
        />
        <ForensicsSection onInspect={setActiveScience} />
        <LiveDashboardSection
          dashboardUrl={DASHBOARD_URL}
          onOpenFullscreen={() => setDashboardModalOpen(true)}
        />
      </main>

      <Footer onLaunchDashboard={() => setDashboardModalOpen(true)} />

      {/* Focus World Science Inspector Modal */}
      <ScienceModal item={activeScience} onClose={() => setActiveScience(null)} />

      {/* Fullscreen Live Interactive Dashboard Modal */}
      <AnimatePresence>
        {dashboardModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex flex-col bg-slate-950/95 backdrop-blur-md p-1.5 sm:p-2.5"
          >
            <div className="flex items-center justify-between gap-3 rounded-t-2xl border border-slate-800 bg-slate-900/90 px-4 py-2.5">
              <div className="flex items-center gap-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="font-display text-sm font-bold text-white">
                  RailPulse UK v5.1 — Live Interactive BI Engine
                </span>
                <span className="hidden sm:inline-block rounded-md bg-sky-500/15 border border-sky-400/30 px-2 py-0.5 font-mono text-[10px] text-sky-300">
                  31,653 Journeys · 49 SVG Visuals
                </span>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={DASHBOARD_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/80 px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-sky-400/50 hover:text-white transition-colors"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">New Tab</span>
                </a>
                <button
                  type="button"
                  onClick={() => setDashboardModalOpen(false)}
                  aria-label="Close Fullscreen Dashboard"
                  className="inline-flex items-center gap-1 rounded-lg border border-rose-500/40 bg-rose-500/15 px-3 py-1.5 text-xs font-bold text-rose-200 hover:bg-rose-500/25 transition-colors"
                >
                  <X className="h-4 w-4" />
                  Close
                </button>
              </div>
            </div>
            <div className="flex-1 overflow-hidden rounded-b-2xl border-x border-b border-slate-800 bg-slate-950">
              <iframe
                src={DASHBOARD_URL}
                title="RailPulse UK v5.1 Fullscreen Dashboard"
                className="h-full w-full border-0"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
