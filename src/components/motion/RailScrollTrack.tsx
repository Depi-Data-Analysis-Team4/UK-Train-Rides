"use client";

import { useEffect, useState } from "react";
import { CHAPTERS } from "@/data/projectData";

export function RailScrollTrack() {
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState("hero");

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, h.scrollTop / max)) : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: "-30% 0px -55% 0px" }
    );

    CHAPTERS.forEach((ch) => {
      const el = document.getElementById(ch.id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      {/* Top hairline rail progress bar */}
      <div className="fixed top-0 left-0 right-0 z-50 h-[3px] bg-slate-900/70">
        <div
          className="h-full bg-gradient-to-r from-sky-400 via-emerald-400 to-amber-500 shadow-[0_0_12px_rgba(56,189,248,0.8)]"
          style={{ width: `${progress * 100}%`, transition: "width 60ms linear" }}
        />
      </div>

      {/* Right-edge desktop railway chapter spine (clean dots + hover pill so it never overlaps cards) */}
      <aside
        aria-label="Chapter Navigation"
        className="fixed right-3 top-1/2 z-40 hidden -translate-y-1/2 xl:flex flex-col items-end gap-2.5"
      >
        {CHAPTERS.map((ch) => {
          const active = activeId === ch.id;
          return (
            <a
              key={ch.id}
              href={`#${ch.id}`}
              aria-label={`${ch.num} ${ch.label}`}
              className="group flex items-center gap-2 py-0.5"
            >
              <span className="pointer-events-none rounded-md border border-slate-700/80 bg-slate-950/90 px-2 py-0.5 text-[10.5px] font-mono tracking-wider text-sky-300 opacity-0 translate-x-2 shadow-lg transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0">
                {ch.num} {ch.label}
              </span>
              <span
                className={`block rounded-full transition-all duration-300 ${
                  active
                    ? "h-2.5 w-5 bg-sky-400 shadow-[0_0_12px_rgba(56,189,248,0.9)]"
                    : "h-2 w-2 bg-slate-600 group-hover:bg-slate-300"
                }`}
              />
            </a>
          );
        })}
      </aside>
    </>
  );
}
