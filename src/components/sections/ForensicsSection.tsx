"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Flame, ShieldAlert } from "lucide-react";
import { FORENSIC_CASES, type SciencePayload } from "@/data/projectData";
import { TextReveal } from "@/components/motion/TextReveal";

interface ForensicsSectionProps {
  onInspect: (item: SciencePayload) => void;
}

export function ForensicsSection({ onInspect }: ForensicsSectionProps) {
  return (
    <section id="forensics" className="relative py-24 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono font-bold tracking-widest text-rose-400 uppercase">
              <Flame className="h-4 w-4" /> Chapter 06 · Forensic Executive Discoveries
            </div>
            <TextReveal>
              <h2 className="mt-2 font-display text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
                4 Hidden Financial &amp; Operational Signals
              </h2>
            </TextReveal>
          </div>
          <p className="max-w-md text-sm text-slate-400 leading-relaxed">
            Headline averages hide the truth. Cross-dimensional forensics uncovered £24K+ in
            point-of-sale refund leakage, a 5.3× long-haul delay cliff, and £106K in latent risk.
          </p>
        </div>

        {/* Asymmetric 12-Col Bento Grid */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-5">
          {FORENSIC_CASES.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => onInspect(item.science)}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className={`group text-left rounded-3xl glass-panel glass-card-hover p-6 sm:p-7 flex flex-col justify-between gap-5 ${item.span}`}
              style={{ borderTop: `3px solid ${item.accent}` }}
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <span
                    className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10.5px] font-mono font-bold tracking-wider"
                    style={{
                      backgroundColor: `${item.accent}1C`,
                      color: item.accent,
                      border: `1px solid ${item.accent}40`,
                    }}
                  >
                    <ShieldAlert className="h-3.5 w-3.5" />
                    {item.kicker}
                  </span>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-slate-400 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>

                <div className="mt-5 flex flex-col sm:flex-row sm:items-baseline gap-3 sm:gap-5">
                  <div
                    className="font-display text-5xl sm:text-6xl font-black tracking-tight tabular-nums leading-none"
                    style={{ color: item.accent }}
                  >
                    {item.stat}
                  </div>
                  <p className="text-xs font-mono text-slate-300 leading-relaxed">
                    {item.statSub}
                  </p>
                </div>

                <h3 className="mt-4 font-display text-xl sm:text-2xl font-bold text-white group-hover:text-sky-100 transition-colors">
                  {item.headline}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">{item.summary}</p>
              </div>

              <div className="pt-4 border-t border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="text-xs text-emerald-300">
                  <span className="font-mono font-bold uppercase text-emerald-400 mr-1.5">
                    Action:
                  </span>
                  {item.action}
                </div>
                <span className="shrink-0 font-mono text-[11px] text-sky-300">
                  Open Forensic Audit →
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
