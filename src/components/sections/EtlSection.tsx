"use client";

import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, DatabaseZap } from "lucide-react";
import { ETL_STAGES, type SciencePayload } from "@/data/projectData";
import { TextReveal } from "@/components/motion/TextReveal";

interface EtlSectionProps {
  onInspect: (item: SciencePayload) => void;
}

export function EtlSection({ onInspect }: EtlSectionProps) {
  return (
    <section id="etl" className="relative py-24 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono font-bold tracking-widest text-sky-400 uppercase">
              <DatabaseZap className="h-4 w-4" /> Chapter 02 · Data Engineering &amp; ETL
            </div>
            <TextReveal>
              <h2 className="mt-2 font-display text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
                From Raw Flat CSV to Governed Dimensional Grain
              </h2>
            </TextReveal>
          </div>
          <p className="max-w-md text-sm text-slate-400 leading-relaxed">
            Before a single visual was drawn, 31,653 railway records passed through 4 deterministic
            repair &amp; synthesis gates—zero dropped cancellations, zero orphan keys.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {ETL_STAGES.map((stage, i) => (
            <motion.button
              key={stage.step}
              type="button"
              onClick={() => onInspect(stage.science)}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group text-left rounded-2xl glass-panel glass-card-hover p-5 flex flex-col justify-between gap-4"
              style={{ borderTop: `3px solid ${stage.accent}` }}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="font-mono text-xs font-extrabold px-2.5 py-1 rounded-lg"
                    style={{ backgroundColor: `${stage.accent}20`, color: stage.accent }}
                  >
                    STEP {stage.step}
                  </span>
                  <span className="text-[10.5px] font-mono text-slate-400">{stage.badge}</span>
                </div>

                <h3 className="mt-4 font-display text-lg font-bold text-white group-hover:text-sky-200 transition-colors">
                  {stage.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">{stage.summary}</p>
              </div>

              <div className="space-y-2.5 pt-3 border-t border-slate-800/80">
                <div className="rounded-xl bg-rose-500/10 border border-rose-500/20 px-3 py-2 text-[11px] font-mono text-rose-300">
                  <span className="text-rose-400/80">BEFORE:</span> {stage.before}
                </div>
                <div className="flex items-center justify-center text-slate-500">
                  <ArrowRight className="h-3.5 w-3.5 rotate-90" />
                </div>
                <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/25 px-3 py-2 text-[11px] font-mono text-emerald-300">
                  <span className="text-emerald-400/80">AFTER:</span> {stage.after}
                </div>

                <div className="pt-1 flex items-center justify-between text-[11px] font-mono text-sky-300">
                  <span>Inspect Transformation SQL</span>
                  <ArrowUpRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
