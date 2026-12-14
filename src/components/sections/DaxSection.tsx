"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Code2, Copy, Search } from "lucide-react";
import { DAX_MEASURES, type DaxMeasure, type SciencePayload } from "@/data/projectData";
import { TextReveal } from "@/components/motion/TextReveal";

interface DaxSectionProps {
  onInspect: (item: SciencePayload) => void;
}

const CATEGORIES: ("All" | DaxMeasure["category"])[] = [
  "All",
  "Volume & Punctuality",
  "Role-Playing",
  "Delay Severity",
  "Commercial & Forensics",
];

export function DaxSection({ onInspect }: DaxSectionProps) {
  const [activeCategory, setActiveCategory] = useState<"All" | DaxMeasure["category"]>("All");
  const [query, setQuery] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DAX_MEASURES.filter((m) => {
      const catOk = activeCategory === "All" || m.category === activeCategory;
      const qOk =
        !q ||
        m.name.toLowerCase().includes(q) ||
        m.formula.toLowerCase().includes(q) ||
        m.note.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [activeCategory, query]);

  const handleCopy = (e: React.MouseEvent, m: DaxMeasure) => {
    e.stopPropagation();
    navigator.clipboard.writeText(`${m.name} = ${m.formula}`);
    setCopiedId(m.id);
    setTimeout(() => setCopiedId(null), 1600);
  };

  return (
    <section id="dax" className="relative py-24 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono font-bold tracking-widest text-violet-400 uppercase">
              <Code2 className="h-4 w-4" /> Chapter 04 · Semantic Layer &amp; DAX Lab
            </div>
            <TextReveal>
              <h2 className="mt-2 font-display text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
                17 Reconciled DAX Measures · 0.00% SQL Variance
              </h2>
            </TextReveal>
          </div>
          <p className="max-w-md text-sm text-slate-400 leading-relaxed">
            Every KPI card, role-playing hub butterfly, and Delay Repay forensic chart evaluates
            against these 17 deterministic formulas—click any card to inspect its business logic.
          </p>
        </div>

        {/* Filter Bar & Search */}
        <div className="mt-10 flex flex-col lg:flex-row lg:items-center justify-between gap-4 rounded-2xl glass-panel p-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat;
              const count =
                cat === "All"
                  ? DAX_MEASURES.length
                  : DAX_MEASURES.filter((m) => m.category === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`relative rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
                    isActive ? "text-slate-950" : "text-slate-300 hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="dax-cat-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-sky-400 to-cyan-300"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    {cat}
                    <span
                      className={`font-mono text-[10px] px-1.5 py-0.5 rounded-md ${
                        isActive ? "bg-slate-950/15 text-slate-950" : "bg-slate-800 text-slate-400"
                      }`}
                    >
                      {count}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter measures or DAX..."
              aria-label="Filter DAX measures"
              className="w-full rounded-xl border border-slate-700/80 bg-slate-950/70 pl-9 pr-3 py-2 text-xs text-slate-100 placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
            />
          </div>
        </div>

        {/* Measures Grid */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((m, idx) => (
            <motion.div
              key={m.id}
              layout
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: Math.min(idx * 0.03, 0.25) }}
              onClick={() =>
                onInspect({
                  ...m.science,
                  codeLabel: `DAX · ${m.name}`,
                  codeSnippet: `${m.name} =\n${m.formula}`,
                })
              }
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onInspect({
                    ...m.science,
                    codeLabel: `DAX · ${m.name}`,
                    codeSnippet: `${m.name} =\n${m.formula}`,
                  });
                }
              }}
              className="group cursor-pointer rounded-2xl glass-panel glass-card-hover p-5 flex flex-col justify-between gap-4"
              style={{ borderTop: `2.5px solid ${m.accent}` }}
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span
                      className="inline-block rounded-md px-2 py-0.5 text-[10px] font-mono font-bold uppercase tracking-wider"
                      style={{ backgroundColor: `${m.accent}18`, color: m.accent }}
                    >
                      {m.category}
                    </span>
                    <h3 className="mt-2 font-display text-base font-bold text-white group-hover:text-sky-200 transition-colors">
                      {m.name}
                    </h3>
                  </div>
                  <div
                    className="shrink-0 font-display text-xl font-extrabold tabular-nums"
                    style={{ color: m.accent }}
                  >
                    {m.value}
                  </div>
                </div>

                <div className="mt-3 rounded-xl border border-slate-800 bg-slate-950/85 p-3 font-mono text-[11px] leading-relaxed text-sky-200/95 overflow-x-auto">
                  <code>{m.formula}</code>
                </div>
                <p className="mt-3 text-xs text-slate-400 leading-relaxed">{m.note}</p>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-slate-800/80 text-[11px]">
                <button
                  type="button"
                  onClick={(e) => handleCopy(e, m)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900/90 border border-slate-700/70 px-2.5 py-1 font-mono text-slate-300 hover:border-sky-400/50 hover:text-white transition-colors"
                >
                  {copiedId === m.id ? (
                    <>
                      <Check className="h-3 w-3 text-emerald-400" />
                      <span className="text-emerald-300">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      <span>Copy DAX</span>
                    </>
                  )}
                </button>
                <span className="inline-flex items-center gap-1 font-mono text-sky-300">
                  Focus World
                  <ArrowUpRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="mt-8 rounded-2xl glass-panel p-10 text-center text-sm text-slate-400">
            No DAX measures matched &ldquo;{query}&rdquo;. Clear the search filter to view all 17
            reconciled formulas.
          </div>
        )}
      </div>
    </section>
  );
}
