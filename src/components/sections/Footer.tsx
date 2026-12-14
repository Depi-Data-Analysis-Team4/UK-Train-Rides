"use client";

import {
  ArrowUp,
  CheckCircle2,
  Crown,
  Github,
  Linkedin,
  MonitorPlay,
  TrainFront,
  Users,
} from "lucide-react";
import { CHAPTERS, PROJECT_META, TEAM_MEMBERS } from "@/data/projectData";

interface FooterProps {
  onLaunchDashboard: () => void;
}

export function Footer({ onLaunchDashboard }: FooterProps) {
  const leader = TEAM_MEMBERS.find((m) => m.isLeader) || TEAM_MEMBERS[0];
  const others = TEAM_MEMBERS.filter((m) => !m.isLeader);

  return (
    <footer className="relative border-t border-slate-800/80 bg-slate-950/90 pt-16 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* ==================== TEAM CONTRIBUTIONS & OWNERSHIP (AT VERY BOTTOM) ==================== */}
        <section
          id="team-credits"
          className="scroll-mt-24 pb-14 mb-14 border-b border-slate-800/80"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-mono font-bold tracking-widest text-sky-400 uppercase">
                <Users className="h-4 w-4" /> DEPI Data Analytics Track · Team 4
              </div>
              <h2 className="mt-2 font-display text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
                Team Contributions &amp; Ownership
              </h2>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-900/75 px-3.5 py-2 text-xs font-mono text-slate-300">
              Supervised by <span className="text-sky-300 font-bold">{PROJECT_META.instructor}</span>
            </div>
          </div>

          {/* Featured Team Leader Card — Hessin Taha */}
          <div
            className="mt-7 rounded-2xl glass-panel p-5 sm:p-6"
            style={{ borderTop: `3px solid ${leader.accent}` }}
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-start gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-500/15 border border-sky-400/40 text-sky-300">
                  <Crown className="h-5 w-5" />
                </span>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-display text-lg sm:text-xl font-extrabold text-white">
                      {leader.name}
                    </h3>
                    <span className="rounded-full bg-sky-500/20 border border-sky-400/40 px-2.5 py-0.5 text-[11px] font-mono font-bold text-sky-300">
                      {leader.role}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-400">
                    End-to-End Analytics Suite Owner — All 6 Power BI Pages, Landing, Deep-Dive &amp; Interactive Web Experience
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {leader.linkedinUrl && (
                  <a
                    href={leader.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#0A66C2]/25 border border-[#38BDF8]/45 px-3.5 py-2 text-xs font-bold text-sky-200 hover:bg-[#0A66C2]/45 hover:text-white transition-colors"
                  >
                    <Linkedin className="h-3.5 w-3.5" />
                    LinkedIn Profile
                  </a>
                )}
                <a
                  href={leader.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700/80 bg-slate-900/75 px-3.5 py-2 text-xs font-semibold text-slate-200 hover:border-sky-400/50 hover:text-white transition-colors"
                >
                  <Github className="h-3.5 w-3.5" />
                  {leader.githubHandle}
                </a>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-2.5">
              {leader.contributions.map((c, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-2 rounded-xl bg-slate-900/70 border border-slate-800/80 px-3.5 py-2.5 text-xs text-slate-200"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-sky-400 mt-0.5" />
                  <span>{c}</span>
                </div>
              ))}
            </div>
          </div>

          {/* 4 Team Members Grid */}
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {others.map((member) => (
              <div
                key={member.id}
                className="rounded-2xl glass-panel p-4 flex flex-col justify-between gap-3"
                style={{ borderTop: `2px solid ${member.accent}` }}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-base font-bold text-white">
                      {member.name}
                    </h3>
                    <a
                      href={member.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-800 bg-slate-900/80 px-2 py-1 text-[10.5px] font-mono text-slate-300 hover:border-sky-400/50 hover:text-white transition-colors"
                    >
                      <Github className="h-3 w-3" />
                      {member.githubHandle}
                    </a>
                  </div>
                  <div
                    className="mt-1 text-[11px] font-mono font-semibold"
                    style={{ color: member.accent }}
                  >
                    {member.role}
                  </div>
                  <ul className="mt-3 space-y-1.5">
                    {member.contributions.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-1.5 text-xs text-slate-300 leading-snug"
                      >
                        <span
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                          style={{ backgroundColor: member.accent }}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ==================== FOOTER LINKS & METADATA ==================== */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-slate-800/80">
          <div className="md:col-span-6 space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/15 border border-sky-400/35 text-sky-300">
                <TrainFront className="h-5 w-5" />
              </span>
              <div>
                <div className="font-display text-lg font-extrabold text-white">
                  {PROJECT_META.name}{" "}
                  <span className="text-sky-400 font-mono text-sm">{PROJECT_META.version}</span>
                </div>
                <div className="text-xs text-slate-400">{PROJECT_META.fullTitle}</div>
              </div>
            </div>
            <p className="max-w-lg text-sm leading-relaxed text-slate-400">
              End-to-end National Rail Business Intelligence platform—engineered from raw CSV
              profiling and a 7-table SQL Server Star Schema to 17 reconciled DAX measures, 49
              Vector-SVG visuals, and live executive forensics.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1 text-xs font-mono text-slate-400">
              <span className="rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-1.5">
                {PROJECT_META.program}
              </span>
              <span className="rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-1.5">
                Supervised by {PROJECT_META.instructor}
              </span>
            </div>
          </div>

          <div className="md:col-span-3">
            <div className="text-xs font-mono font-bold uppercase tracking-wider text-slate-300">
              Story Chapters
            </div>
            <ul className="mt-4 space-y-2">
              {CHAPTERS.map((ch) => (
                <li key={ch.id}>
                  <a
                    href={`#${ch.id}`}
                    className="text-xs text-slate-400 hover:text-sky-300 transition-colors"
                  >
                    <span className="font-mono text-sky-500/80 mr-2">{ch.num}</span>
                    {ch.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <div className="text-xs font-mono font-bold uppercase tracking-wider text-slate-300">
              Quick Actions
            </div>
            <button
              type="button"
              onClick={onLaunchDashboard}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-cyan-400 px-4 py-2.5 text-xs font-bold text-slate-950 hover:brightness-110 transition-all"
            >
              <MonitorPlay className="h-4 w-4" />
              Open Fullscreen Dashboard
            </button>
            <a
              href={PROJECT_META.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/70 px-4 py-2.5 text-xs font-semibold text-slate-200 hover:border-sky-400/50 hover:text-white transition-colors"
            >
              <Github className="h-4 w-4" />
              GitHub Repository
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            {PROJECT_META.datasetSpan} · Reconciled 0.00% SQL Variance
          </div>
          <a
            href="#hero"
            className="inline-flex items-center gap-1.5 font-mono text-slate-400 hover:text-sky-300 transition-colors"
          >
            Back to Top <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
