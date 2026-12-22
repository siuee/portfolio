"use client";

import { useEffect, useRef, useState } from "react";
import { recordVisit } from "./views";

const format = new Intl.NumberFormat("en-US");

export default function ViewCounter() {
  const [stats, setStats] = useState<Awaited<ReturnType<typeof recordVisit>>>(null);
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let id: string;
    try {
      const key = "portfolio:session";
      id = sessionStorage.getItem(key) || crypto.randomUUID();
      sessionStorage.setItem(key, id);
    } catch {
      return;
    }
    let stopped = false;
    let pending = false;
    const beat = async () => {
      if (document.hidden || pending) return;
      pending = true;
      const next = await recordVisit(id).catch(() => null);
      pending = false;
      if (!stopped) setStats(next);
    };
    void beat();
    const timer = window.setInterval(beat, 20000);
    document.addEventListener("visibilitychange", beat);
    return () => {
      stopped = true;
      clearInterval(timer);
      document.removeEventListener("visibilitychange", beat);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const close = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, [open]);

  if (!stats) return null;
  return (
    <div ref={root} data-testid="view-counter"
      className="fixed left-3 sm:left-5 bottom-[max(12px,env(safe-area-inset-bottom))] z-40"
      onKeyDown={e => { if (e.key === "Escape") setOpen(false); }}>
      {open && (
        <div id="visit-details" className="absolute bottom-full mb-2 w-60 max-w-[85vw] rounded-2xl border border-black/10 bg-card p-4 text-sm text-ink shadow-lg">
          <p className="font-semibold">Portfolio visits</p>
          <p className="mt-1 text-ink-2">Each tab counts once. Refreshing or browsing projects keeps the same visit.</p>
          <p className="mt-2 text-ink-2">Live shows tabs active in the last 45 seconds.</p>
        </div>
      )}
      <button type="button" aria-expanded={open} aria-controls={open ? "visit-details" : undefined}
        onBlur={() => setOpen(false)} onClick={() => setOpen(v => !v)}
        className="flex min-h-10 items-center gap-3 rounded-full border border-white/15 bg-ink/90 px-4 font-mono text-xs text-paper shadow-md backdrop-blur-md transition-colors hover:bg-ink focus-visible:outline-offset-4">
        <span className="flex items-center gap-1.5">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" />
            <circle cx="12" cy="12" r="3" />
          </svg>
          <span className="sr-only">Total visits</span>{format.format(stats.total)}
        </span>
        <span className="flex items-center gap-2 border-l border-white/20 pl-3">
          <span className="relative size-2 rounded-full bg-emerald-400" aria-hidden="true">
            <span className="absolute inset-0 rounded-full bg-emerald-400 opacity-60 motion-safe:animate-ping" />
          </span>
          {format.format(stats.live)} live
        </span>
      </button>
    </div>
  );
}
