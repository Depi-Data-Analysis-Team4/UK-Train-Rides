"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy, Cpu, Lightbulb, ShieldCheck, Sparkles, X } from "lucide-react";
import type { SciencePayload } from "@/data/projectData";

interface ScienceModalProps {
  item: SciencePayload | null;
  onClose: () => void;
}

export function ScienceModal({ item, onClose }: ScienceModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (item) {
      window.addEventListener("keydown", onKey);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [item, onClose]);

  const copyCode = () => {
    if (!item?.codeSnippet) return;
    navigator.clipboard.writeText(item.codeSnippet);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4 sm:p-6 overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ type: "spring", stiffness: 340, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl rounded-3xl glass-panel overflow-hidden my-auto"
            style={{ borderTop: `3px solid ${item.accent}` }}
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-slate-800/80 px-6 py-5 bg-slate-900/40">
              <div>
                <span
                  className="inline-block rounded-full px-3 py-1 text-[10.5px] font-mono font-bold tracking-wider"
                  style={{
                    backgroundColor: `${item.accent}20`,
                    color: item.accent,
                    border: `1px solid ${item.accent}45`,
                  }}
                >
                  FOCUS WORLD · {item.badge}
                </span>
                <h3 className="mt-2 font-display text-xl sm:text-2xl font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm text-slate-400">{item.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close Focus World"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-700/70 bg-slate-900/70 text-slate-300 hover:border-sky-400/50 hover:text-white transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Optional highlight metrics */}
            {item.metrics && item.metrics.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 px-6 pt-5">
                {item.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-xl border border-slate-800 bg-slate-900/60 px-4 py-3"
                  >
                    <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                      {m.label}
                    </div>
                    <div
                      className="mt-1 font-display text-xl font-extrabold"
                      style={{ color: m.accent || "#F8FAFC" }}
                    >
                      {m.value}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* 4 Structured Analytical Quadrants */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-6">
              <div className="rounded-2xl border border-slate-800/90 bg-slate-900/50 p-4">
                <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-sky-300">
                  <Cpu className="h-4 w-4" /> 01 · Mechanism &amp; Formula
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-200">{item.mechanism}</p>
              </div>

              <div className="rounded-2xl border border-slate-800/90 bg-slate-900/50 p-4">
                <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-violet-300">
                  <ShieldCheck className="h-4 w-4" /> 02 · Engineering Problem Solved
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-200">{item.problemSolved}</p>
              </div>

              <div className="rounded-2xl border border-slate-800/90 bg-slate-900/50 p-4">
                <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-amber-400">
                  <Sparkles className="h-4 w-4" /> 03 · Verified Data Discovery
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-200">{item.discovery}</p>
              </div>

              <div className="rounded-2xl border border-slate-800/90 bg-slate-900/50 p-4">
                <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-emerald-300">
                  <Lightbulb className="h-4 w-4" /> 04 · Connected Business Impact
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-200">{item.impact}</p>
              </div>
            </div>

            {/* Optional SQL/DAX Code Block */}
            {item.codeSnippet && (
              <div className="px-6 pb-6">
                <div className="rounded-2xl border border-slate-800 bg-slate-950/90 overflow-hidden">
                  <div className="flex items-center justify-between border-b border-slate-800/80 px-4 py-2">
                    <span className="text-[11px] font-mono text-sky-300">
                      {item.codeLabel || "Code Reference"}
                    </span>
                    <button
                      type="button"
                      onClick={copyCode}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-slate-800/80 px-2.5 py-1 text-[11px] font-medium text-slate-200 hover:bg-slate-700 transition-colors"
                    >
                      {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                      {copied ? "Copied" : "Copy"}
                    </button>
                  </div>
                  <pre className="overflow-x-auto p-4 text-xs font-mono leading-relaxed text-slate-200">
                    <code>{item.codeSnippet}</code>
                  </pre>
                </div>
              </div>
            )}

            <div className="flex items-center justify-between border-t border-slate-800/80 bg-slate-950/60 px-6 py-3 text-[11px] text-slate-400">
              <span>Press <kbd className="rounded bg-slate-800 px-1.5 py-0.5 font-mono text-slate-200">Esc</kbd> or click outside to close</span>
              <span className="font-mono text-sky-300/80">RailPulse UK · Focus World Inspector</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
