"use client";

import { CHAPTERS, PROJECT_META } from "@/data/projectData";
import { Github, MonitorPlay, TrainFront } from "lucide-react";

interface HeaderProps {
  onLaunchDashboard: () => void;
}

export function Header({ onLaunchDashboard }: HeaderProps) {
  return (
    <header className="fixed top-3 left-0 right-0 z-40 px-4">
      <div className="mx-auto flex max-w-7xl items-center justify-between rounded-2xl glass-panel px-4 py-2.5">
        <a href="#hero" className="flex items-center gap-2.5 group">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-500/15 border border-sky-400/35 text-sky-300 group-hover:scale-105 transition-transform">
            <TrainFront className="h-5 w-5" />
          </span>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-display text-sm font-bold tracking-tight text-white">
                {PROJECT_META.name}
              </span>
              <span className="rounded-full bg-sky-500/15 border border-sky-400/30 px-2 py-0.5 text-[10px] font-mono font-semibold text-sky-300">
                {PROJECT_META.version}
              </span>
            </div>
            <p className="hidden sm:block text-[10.5px] text-slate-400">
              National Rail Executive Intelligence
            </p>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-1">
          {CHAPTERS.map((ch) => (
            <a
              key={ch.id}
              href={`#${ch.id}`}
              className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-300 hover:bg-white/5 hover:text-white transition-colors"
            >
              <span className="mr-1 font-mono text-[10px] text-sky-400/80">{ch.num}</span>
              {ch.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={PROJECT_META.repoUrl}
            target="_blank"
            rel="noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-xl border border-slate-700/70 bg-slate-900/60 px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-sky-400/50 hover:text-white transition-colors"
          >
            <Github className="h-3.5 w-3.5" />
            GitHub
          </a>
          <button
            type="button"
            onClick={onLaunchDashboard}
            className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-sky-500 to-cyan-400 px-3.5 py-1.5 text-xs font-bold text-slate-950 shadow-[0_0_24px_rgba(56,189,248,0.35)] hover:brightness-110 transition-all"
          >
            <MonitorPlay className="h-3.5 w-3.5" />
            Live Dashboard
          </button>
        </div>
      </div>
    </header>
  );
}
