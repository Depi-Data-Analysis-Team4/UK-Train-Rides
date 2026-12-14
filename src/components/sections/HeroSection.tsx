"use client";

import { motion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowUpRight,
  Crown,
  Github,
  Linkedin,
  MonitorPlay,
  Sparkles,
  Users,
} from "lucide-react";
import {
  HERO_KPIS,
  PROJECT_META,
  TEAM_MEMBERS,
  type SciencePayload,
} from "@/data/projectData";
import { TextReveal } from "@/components/motion/TextReveal";
import { Magnetic } from "@/components/motion/Magnetic";

interface HeroSectionProps {
  onInspect: (item: SciencePayload) => void;
  onLaunchDashboard: () => void;
}

export function HeroSection({ onInspect, onLaunchDashboard }: HeroSectionProps) {
  const leader = TEAM_MEMBERS.find((m) => m.isLeader) || TEAM_MEMBERS[0];
  const others = TEAM_MEMBERS.filter((m) => !m.isLeader);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center pt-28 pb-16 px-4 sm:px-6 lg:px-8 grid-bg"
    >
      {/* Ambient glowing orbs */}
      <div className="pointer-events-none absolute top-24 left-1/4 h-72 w-72 rounded-full bg-sky-500/15 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-12 right-1/4 h-72 w-72 rounded-full bg-amber-500/10 blur-[120px]" />

      <div className="relative mx-auto w-full max-w-7xl">
        {/* Top status badge */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 rounded-full border border-sky-400/35 bg-sky-500/10 px-4 py-1.5 text-xs font-mono text-sky-300"
        >
          <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
          {PROJECT_META.program} · {PROJECT_META.datasetSpan}
        </motion.div>

        {/* Monumental Display Headline */}
        <div className="mt-6 max-w-5xl">
          <TextReveal>
            <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.03]">
              92.3% On-Time —{" "}
              <span className="bg-gradient-to-r from-sky-400 via-emerald-300 to-amber-400 bg-clip-text text-transparent">
                Or Is It?
              </span>
            </h1>
          </TextReveal>
          <TextReveal delay={0.1}>
            <p className="mt-5 max-w-3xl text-base sm:text-lg text-slate-300 leading-relaxed">
              The complete end-to-end engineering story of{" "}
              <strong className="text-white">RailPulse UK (v5.1)</strong>: from raw flat CSV
              records and a 7-table SQL Server Star Schema to 17 reconciled DAX measures, 49
              Vector-SVG Deneb visuals, forensic refund discoveries, and a live 6-page interactive
              intelligence suite.
            </p>
          </TextReveal>
        </div>

        {/* Team Leader Spotlight + Compact Team 4 Roster Strip (No detailed breakdown at top) */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.16 }}
          className="mt-7 rounded-2xl glass-panel border border-sky-400/25 px-4 py-3.5 sm:px-5"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-500/15 border border-sky-400/40 text-sky-300">
                <Crown className="h-5 w-5" />
              </span>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-display text-sm sm:text-base font-extrabold text-white">
                    {leader.name}
                  </span>
                  <span className="rounded-full bg-sky-500/20 border border-sky-400/40 px-2.5 py-0.5 text-[10.5px] font-mono font-bold text-sky-300">
                    {leader.role}
                  </span>
                </div>
                <p className="text-[11.5px] text-slate-400">
                  Supervised by <span className="text-slate-200 font-medium">{PROJECT_META.instructor}</span>
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {leader.linkedinUrl && (
                <a
                  href={leader.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#0A66C2]/25 border border-[#38BDF8]/45 px-3 py-1.5 text-xs font-bold text-sky-200 hover:bg-[#0A66C2]/45 hover:text-white transition-colors"
                >
                  <Linkedin className="h-3.5 w-3.5" />
                  LinkedIn
                </a>
              )}
              <a
                href={leader.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700/80 bg-slate-900/70 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:border-sky-400/50 hover:text-white transition-colors"
              >
                <Github className="h-3.5 w-3.5" />
                {leader.githubHandle}
              </a>
            </div>
          </div>

          {/* Compact Team Roster Strip (Names & short roles only; full breakdown at bottom) */}
          <div className="mt-3 pt-3 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2 text-[11.5px]">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-slate-400">
              <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-wider text-slate-500">
                <Users className="h-3.5 w-3.5 text-sky-400/80" /> Team 4:
              </span>
              {others.map((m) => (
                <span
                  key={m.id}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900/70 border border-slate-800/80 px-2.5 py-0.5 text-slate-300"
                >
                  <span className="font-semibold text-slate-100">{m.name}</span>
                  <span className="text-slate-500">·</span>
                  <span className="text-[10.5px] text-slate-400">{m.shortRole}</span>
                </span>
              ))}
            </div>
            <a
              href="#team-credits"
              className="font-mono text-[10.5px] text-sky-400 hover:text-sky-300 transition-colors whitespace-nowrap"
            >
              Full Team Contributions ↓
            </a>
          </div>
        </motion.div>

        {/* Magnetic CTA Row */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.22 }}
          className="mt-7 flex flex-wrap items-center gap-4"
        >
          <Magnetic>
            <a
              href="#etl"
              className="inline-flex items-center gap-2 rounded-2xl bg-white px-6 py-3.5 text-sm font-bold text-slate-950 shadow-[0_12px_36px_rgba(255,255,255,0.16)] hover:bg-sky-100 transition-colors"
            >
              Start the Full Story
              <ArrowDownRight className="h-4 w-4" />
            </a>
          </Magnetic>

          <Magnetic>
            <button
              type="button"
              onClick={onLaunchDashboard}
              className="inline-flex items-center gap-2 rounded-2xl border border-sky-400/45 bg-sky-500/15 px-6 py-3.5 text-sm font-bold text-sky-200 hover:bg-sky-500/25 transition-colors"
            >
              <MonitorPlay className="h-4 w-4" />
              Open Live Interactive Dashboard v5.1
            </button>
          </Magnetic>

          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Sparkles className="h-3.5 w-3.5 text-amber-400" />
            Click any KPI, SQL table, DAX card, or dashboard visual to open its{" "}
            <strong className="text-slate-200">Focus Inspector</strong>
          </span>
        </motion.div>

        {/* 5 Flagship Interactive Executive KPI Cards */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {HERO_KPIS.map((kpi, idx) => (
            <motion.button
              key={kpi.id}
              type="button"
              onClick={() => onInspect(kpi.science)}
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 + idx * 0.07, ease: [0.22, 1, 0.36, 1] }}
              className="group relative text-left rounded-2xl glass-panel glass-card-hover p-4 overflow-hidden"
              style={{ borderTop: `3px solid ${kpi.accent}` }}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10.5px] font-mono font-bold tracking-wider text-slate-400">
                  {kpi.label}
                </span>
                <span
                  className="rounded-full px-2 py-0.5 text-[10px] font-mono font-semibold"
                  style={{
                    backgroundColor: `${kpi.accent}20`,
                    color: kpi.accent,
                  }}
                >
                  {kpi.pill}
                </span>
              </div>
              <div
                className="mt-2 font-display text-3xl font-extrabold tracking-tight"
                style={{ color: kpi.accent }}
              >
                {kpi.value}
              </div>
              <div className="mt-1.5 text-[11.5px] text-slate-400 leading-snug">{kpi.sub}</div>
              <div className="mt-3 flex items-center gap-1 text-[10.5px] font-mono text-sky-300 opacity-75 group-hover:opacity-100">
                Inspect Science <ArrowUpRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
