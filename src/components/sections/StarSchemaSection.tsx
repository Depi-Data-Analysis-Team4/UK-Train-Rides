"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Layers, Link2 } from "lucide-react";
import { SCHEMA_TABLES, SQL_VALIDATION_STEPS, type SciencePayload } from "@/data/projectData";
import { TextReveal } from "@/components/motion/TextReveal";

interface StarSchemaSectionProps {
  onInspect: (item: SciencePayload) => void;
}

export function StarSchemaSection({ onInspect }: StarSchemaSectionProps) {
  const [highlightRolePlaying, setHighlightRolePlaying] = useState(true);
  const [activeStep, setActiveStep] = useState(SQL_VALIDATION_STEPS[0].id);
  const currentSql = SQL_VALIDATION_STEPS.find((s) => s.id === activeStep) || SQL_VALIDATION_STEPS[0];

  const fact = SCHEMA_TABLES.find((t) => t.id === "fact")!;
  const dims = SCHEMA_TABLES.filter((t) => t.kind === "dim");

  return (
    <section id="schema" className="relative py-24 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono font-bold tracking-widest text-emerald-400 uppercase">
              <Layers className="h-4 w-4" /> Chapter 03 · SQL Server Star Schema (DepiTrainUKTeam4)
            </div>
            <TextReveal>
              <h2 className="mt-2 font-display text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
                7-Table Star Schema &amp; 11 Role-Playing Foreign Keys
              </h2>
            </TextReveal>
          </div>

          <button
            type="button"
            onClick={() => setHighlightRolePlaying((v) => !v)}
            className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-xs font-mono font-semibold transition-all ${
              highlightRolePlaying
                ? "border-amber-400/50 bg-amber-500/15 text-amber-300"
                : "border-slate-700 bg-slate-900/60 text-slate-300"
            }`}
          >
            <Link2 className="h-4 w-4" />
            {highlightRolePlaying ? "USERELATIONSHIP Keys Highlighted" : "Highlight Role-Playing Keys"}
          </button>
        </div>

        {/* Interactive Visual Star Schema Canvas */}
        <div className="mt-10 rounded-3xl glass-panel p-5 sm:p-8 relative overflow-hidden">
          <div className="text-xs font-mono text-slate-400 mb-6 flex flex-wrap items-center justify-between gap-2">
            <span>Click any of the 7 tables below to inspect schema columns, keys &amp; SQL logic</span>
            <span className="flex items-center gap-4">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-0.5 w-5 bg-sky-400 inline-block" /> Active 1:* Join
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-0.5 w-5 border-t-2 border-dashed border-amber-400 inline-block" /> Inactive USERELATIONSHIP
              </span>
            </span>
          </div>

          {/* Desktop Interactive SVG Star Topology + Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-center">
            {/* Left 3 Dimensions */}
            <div className="space-y-4">
              {dims.slice(0, 3).map((tbl) => {
                const isRP = tbl.relationType.includes("USERELATIONSHIP");
                return (
                  <motion.button
                    key={tbl.id}
                    type="button"
                    onClick={() => onInspect(tbl.science)}
                    whileHover={{ x: 4 }}
                    className={`w-full text-left rounded-2xl border p-4 bg-slate-900/75 transition-all ${
                      highlightRolePlaying && isRP
                        ? "border-amber-400/60 shadow-[0_0_24px_rgba(255,122,26,0.14)]"
                        : "border-slate-800 hover:border-sky-400/50"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-sm font-bold text-white">{tbl.name}</span>
                      <span
                        className="rounded-full px-2 py-0.5 text-[10px] font-mono"
                        style={{ backgroundColor: `${tbl.accent}20`, color: tbl.accent }}
                      >
                        {tbl.rows} rows
                      </span>
                    </div>
                    <div className="mt-1 text-[11px] font-mono text-amber-300/90">
                      {tbl.relationType}
                    </div>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {tbl.columns.map((c) => (
                        <span key={c} className="rounded bg-slate-800/90 px-2 py-0.5 text-[10px] font-mono text-slate-300">
                          {c}
                        </span>
                      ))}
                    </div>
                  </motion.button>
                );
              })}
            </div>

            {/* Center Fact Table Hub */}
            <motion.button
              type="button"
              onClick={() => onInspect(fact.science)}
              whileHover={{ scale: 1.02 }}
              className="w-full text-left rounded-3xl border-2 border-sky-400/70 bg-gradient-to-b from-sky-950/60 to-slate-950/90 p-6 shadow-[0_0_50px_rgba(56,189,248,0.18)]"
            >
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-sky-500/20 border border-sky-400/40 px-3 py-0.5 text-[10px] font-mono font-bold text-sky-300">
                  CENTRAL FACT HUB
                </span>
                <ArrowUpRight className="h-4 w-4 text-sky-300" />
              </div>
              <h3 className="mt-3 font-mono text-xl font-extrabold text-white">{fact.name}</h3>
              <div className="mt-1 font-display text-3xl font-black text-sky-400">
                {fact.rows} <span className="text-sm font-mono font-normal text-slate-400">rows · 11 FKs</span>
              </div>
              <ul className="mt-4 space-y-1.5 border-t border-slate-800 pt-3">
                {fact.columns.map((col) => (
                  <li key={col} className="text-[11px] font-mono text-slate-300 flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-sky-400 shrink-0" />
                    {col}
                  </li>
                ))}
              </ul>
            </motion.button>

            {/* Right 3 Dimensions */}
            <div className="space-y-4">
              {dims.slice(3, 6).map((tbl) => (
                <motion.button
                  key={tbl.id}
                  type="button"
                  onClick={() => onInspect(tbl.science)}
                  whileHover={{ x: -4 }}
                  className="w-full text-left rounded-2xl border border-slate-800 hover:border-sky-400/50 p-4 bg-slate-900/75 transition-all"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-sm font-bold text-white">{tbl.name}</span>
                    <span
                      className="rounded-full px-2 py-0.5 text-[10px] font-mono"
                      style={{ backgroundColor: `${tbl.accent}20`, color: tbl.accent }}
                    >
                      {tbl.rows} rows
                    </span>
                  </div>
                  <div className="mt-1 text-[11px] font-mono text-sky-300/80">{tbl.relationType}</div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {tbl.columns.map((c) => (
                      <span key={c} className="rounded bg-slate-800/90 px-2 py-0.5 text-[10px] font-mono text-slate-300">
                        {c}
                      </span>
                    ))}
                  </div>
                </motion.button>
              ))}
            </div>
          </div>

          {/* Interactive 3-Step SQL Validation Switcher */}
          <div className="mt-8 border-t border-slate-800/80 pt-6">
            <div className="flex flex-wrap items-center gap-2">
              {SQL_VALIDATION_STEPS.map((st) => (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => setActiveStep(st.id)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-mono font-semibold transition-all ${
                    activeStep === st.id
                      ? "bg-emerald-500/20 border border-emerald-400/50 text-emerald-300"
                      : "bg-slate-900/70 border border-slate-800 text-slate-400 hover:text-white"
                  }`}
                >
                  {st.label}
                </button>
              ))}
            </div>

            <div className="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-4">
              <pre className="lg:col-span-7 overflow-x-auto rounded-2xl border border-slate-800 bg-slate-950/90 p-4 text-xs font-mono leading-relaxed text-sky-200">
                <code>{currentSql.sql}</code>
              </pre>
              <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {currentSql.output.map((row) => (
                  <div
                    key={row.k}
                    className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-3"
                  >
                    <div className="flex items-center gap-1.5 text-[10.5px] font-mono text-emerald-300">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0" /> {row.k}
                    </div>
                    <div className="mt-1 text-xs font-semibold text-white">{row.v}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
