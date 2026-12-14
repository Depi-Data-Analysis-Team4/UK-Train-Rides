"use client";

import { useEffect, useRef, useState } from "react";
import { ExternalLink, Maximize2, MonitorPlay, Sparkles } from "lucide-react";
import { TextReveal } from "@/components/motion/TextReveal";
import { Magnetic } from "@/components/motion/Magnetic";

interface LiveDashboardSectionProps {
  dashboardUrl: string;
  onOpenFullscreen: () => void;
}

export function LiveDashboardSection({
  dashboardUrl,
  onOpenFullscreen,
}: LiveDashboardSectionProps) {
  const stageHostRef = useRef<HTMLDivElement | null>(null);
  const [scale, setScale] = useState<number>(1);

  useEffect(() => {
    const el = stageHostRef.current;
    if (!el) return;
    const updateScale = () => {
      const w = el.clientWidth;
      if (w > 0) setScale(w / 1600);
    };
    updateScale();
    const ro = new ResizeObserver(updateScale);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <section
      id="live-dashboard"
      className="relative scroll-mt-24 py-20 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono font-bold tracking-widest text-emerald-400 uppercase">
              <MonitorPlay className="h-4 w-4" /> Chapter 07 · Live Interactive Dashboard (v5.1)
            </div>
            <TextReveal>
              <h2 className="mt-2 font-display text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
                Test Every Slicer, Hub &amp; SVG Visual Live
              </h2>
            </TextReveal>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Magnetic>
              <button
                type="button"
                onClick={onOpenFullscreen}
                className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-sky-500 to-cyan-400 px-5 py-3 text-xs font-bold text-slate-950 shadow-[0_0_28px_rgba(56,189,248,0.35)] hover:brightness-110 transition-all"
              >
                <Maximize2 className="h-4 w-4" />
                Launch Fullscreen Mode
              </button>
            </Magnetic>
            <a
              href={dashboardUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-2xl border border-slate-700/80 bg-slate-900/75 px-4 py-3 text-xs font-semibold text-slate-100 hover:border-sky-400/50 hover:text-white transition-colors"
            >
              <ExternalLink className="h-4 w-4 text-sky-300" />
              Open Standalone Tab
            </a>
          </div>
        </div>

        {/* Midnight Liquid Glass Browser Chrome — True 16:9 Scaled Stage (Zero Clipping / Zero Scroll) */}
        <div className="mt-8 rounded-3xl glass-panel overflow-hidden shadow-[0_32px_90px_rgba(0,0,0,0.65)]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/90 bg-slate-950/85 px-5 py-3">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-rose-500/80" />
              <span className="h-3 w-3 rounded-full bg-amber-400/80" />
              <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
              <span className="ml-3 rounded-lg bg-slate-900 border border-slate-800 px-3 py-1 font-mono text-[11px] text-slate-300">
                railpulse-uk.v5.1 / interactive-bi-engine
              </span>
            </div>
            <div className="flex items-center gap-3 text-[11px] font-mono text-sky-300">
              <span className="hidden sm:inline-flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5" /> 16:9 Fit-to-Page · Click any KPI or Chart to Inspect
              </span>
              <button
                type="button"
                onClick={onOpenFullscreen}
                className="rounded-lg bg-sky-500/15 border border-sky-400/35 px-2.5 py-1 text-sky-200 hover:bg-sky-500/25 transition-colors"
              >
                Fullscreen ↗
              </button>
            </div>
          </div>

          <div
            ref={stageHostRef}
            className="relative w-full aspect-video overflow-hidden bg-[#060A14]"
          >
            <iframe
              src={dashboardUrl}
              title="RailPulse UK v5.1 Live Interactive Dashboard"
              style={{
                width: "1600px",
                height: "900px",
                transform: `scale(${scale})`,
                transformOrigin: "top left",
              }}
              className="absolute top-0 left-0 border-0"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
