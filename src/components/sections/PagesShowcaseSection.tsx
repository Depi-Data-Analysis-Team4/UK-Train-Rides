"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Layers, MonitorPlay, Sparkles } from "lucide-react";
import { DASHBOARD_PAGES, type DashboardPageItem, type SciencePayload } from "@/data/projectData";
import { TextReveal } from "@/components/motion/TextReveal";

gsap.registerPlugin(ScrollTrigger);

interface PagesShowcaseSectionProps {
  onInspect: (item: SciencePayload) => void;
  onLaunchDashboard: () => void;
}

export function PagesShowcaseSection({
  onInspect,
  onLaunchDashboard,
}: PagesShowcaseSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    const trackEl = trackRef.current;
    if (!sectionEl || !trackEl) return;

    const mm = gsap.matchMedia();

    mm.add(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      () => {
        const getScrollDistance = () =>
          Math.max(0, trackEl.scrollWidth - window.innerWidth + 120);

        const tween = gsap.to(trackEl, {
          x: () => -getScrollDistance(),
          ease: "none",
          scrollTrigger: {
            trigger: sectionEl,
            start: "top top",
            end: () => `+=${getScrollDistance() + 240}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });

        return () => {
          tween.kill();
        };
      }
    );

    return () => {
      mm.revert();
    };
  }, []);

  return (
    <section
      id="pages"
      ref={sectionRef}
      className="relative py-20 lg:py-0 lg:min-h-screen lg:flex lg:flex-col lg:justify-center overflow-hidden"
    >
      {/* Header with clear breathing room below fixed floating header */}
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 pt-8 lg:pt-24 pb-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono font-bold tracking-widest text-sky-400 uppercase">
              <Layers className="h-4 w-4" /> Chapter 05 · 6-Page Zero-Duplication Analytical Suite
            </div>
            <TextReveal>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl xl:text-5xl font-extrabold text-white tracking-tight">
                49 Vector-SVG Visuals · Custom Numeric KPIs
              </h2>
            </TextReveal>
          </div>
          <div className="flex flex-col items-start lg:items-end gap-2">
            <p className="max-w-md text-sm text-slate-400 lg:text-right leading-relaxed">
              Every analytical page has its own dedicated 4-card pure-numeric KPI ribbon and 6
              bespoke SVG Deneb charts—zero repeated visuals across the entire suite.
            </p>
            <span className="hidden lg:inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-500/10 px-3 py-1 text-[11px] font-mono text-sky-300">
              <Sparkles className="h-3 w-3" /> Scroll down to glide horizontally through all 6 pages
            </span>
          </div>
        </div>
      </div>

      {/* Horizontal Pinned Track on Desktop, Vertical Grid on Mobile */}
      <div className="px-4 sm:px-6 lg:px-8 pb-10">
        <div
          ref={trackRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:flex lg:flex-nowrap gap-6 will-change-transform lg:pr-24"
        >
          {DASHBOARD_PAGES.map((page) => (
            <PageSlideCard
              key={page.id}
              page={page}
              onInspect={onInspect}
              onLaunchDashboard={onLaunchDashboard}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function PageSlideCard({
  page,
  onInspect,
  onLaunchDashboard,
}: {
  page: DashboardPageItem;
  onInspect: (item: SciencePayload) => void;
  onLaunchDashboard: () => void;
}) {
  return (
    <article
      className="w-full lg:w-[660px] xl:w-[720px] shrink-0 rounded-3xl glass-panel p-5 sm:p-6 flex flex-col justify-between gap-4"
      style={{ borderTop: `3px solid ${page.accent}` }}
    >
      <div>
        <div className="flex items-center justify-between gap-3">
          <span
            className="rounded-full px-3 py-1 text-[11px] font-mono font-bold tracking-wider"
            style={{
              backgroundColor: `${page.accent}20`,
              color: page.accent,
              border: `1px solid ${page.accent}45`,
            }}
          >
            {page.num}
          </span>
          <span className="text-[11px] font-mono text-slate-400">
            6 Vector-SVG Visuals · Custom Ribbon
          </span>
        </div>

        <h3 className="mt-2.5 font-display text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          {page.title}
        </h3>
        <p className="mt-1 text-sm text-slate-300">{page.tagline}</p>

        {/* Custom Pure-Numeric KPI Ribbon */}
        <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {page.kpis.map((kpi) => (
            <div
              key={kpi.label}
              className="rounded-xl border border-slate-800/90 bg-slate-950/75 px-3 py-2"
              style={{ borderTop: `2px solid ${kpi.accent}` }}
            >
              <div className="text-[9.5px] font-mono uppercase tracking-wider text-slate-400 truncate">
                {kpi.label}
              </div>
              <div className="mt-0.5 font-display text-lg font-extrabold text-white tabular-nums">
                {kpi.value}
              </div>
              <div
                className="mt-0.5 text-[10px] font-mono truncate"
                style={{ color: kpi.accent }}
              >
                {kpi.pill}
              </div>
            </div>
          ))}
        </div>

        {/* 6 Visuals Blueprint */}
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2">
          {page.visuals.map((v, idx) => (
            <div
              key={v.title}
              className="rounded-xl border border-slate-800/80 bg-slate-900/45 px-3 py-2 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-slate-100 truncate">
                  {idx + 1}. {v.title}
                </span>
                <span className="shrink-0 rounded bg-slate-800 px-1.5 py-0.5 text-[9.5px] font-mono text-slate-300">
                  {v.type}
                </span>
              </div>
              <p className="mt-0.5 text-[11px] font-mono text-sky-300/90 truncate">
                {v.highlight}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Discovery & Actions */}
      <div className="space-y-3 pt-3 border-t border-slate-800/80">
        <div className="rounded-xl border border-slate-800 bg-slate-950/60 px-3.5 py-2.5 text-xs leading-relaxed text-slate-200">
          <span className="font-mono font-bold text-amber-400 uppercase mr-1.5">Key Signal:</span>
          {page.discovery}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onInspect(page.science)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700/80 bg-slate-900/80 px-4 py-2 text-xs font-semibold text-slate-100 hover:border-sky-400/50 hover:text-white transition-colors"
          >
            Inspect Page Science
            <ArrowUpRight className="h-3.5 w-3.5 text-sky-300" />
          </button>

          <button
            type="button"
            onClick={onLaunchDashboard}
            className="inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold text-slate-950 transition-all hover:brightness-110"
            style={{ backgroundColor: page.accent }}
          >
            <MonitorPlay className="h-3.5 w-3.5" />
            Explore in Live v5.1 App
          </button>
        </div>
      </div>
    </article>
  );
}
