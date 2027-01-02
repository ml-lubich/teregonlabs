"use client";

import { useEffect, useRef, useState } from "react";

type CountUpStatProps = {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
  durationMs?: number;
};

export function CountUpStat({
  value,
  prefix = "",
  suffix = "",
  label,
  durationMs = 1400,
}: CountUpStatProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [display, setDisplay] = useState(0);
  const startedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setDisplay(value);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting || startedRef.current) return;
        startedRef.current = true;
        const start = performance.now();
        const tick = (now: number) => {
          const progress = Math.min((now - start) / durationMs, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setDisplay(Math.round(value * eased));
          if (progress < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        observer.disconnect();
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [value, durationMs]);

  return (
    <div
      ref={ref}
      className="group rounded-2xl border border-emerald-400/20 bg-white/[0.03] p-6 backdrop-blur-md transition-transform duration-500 [transform-style:preserve-3d] hover:-translate-y-1 hover:[transform:perspective(800px)_rotateX(4deg)_rotateY(-4deg)]"
    >
      <div
        className="font-display text-5xl font-semibold tracking-[-.06em] tabular-nums text-transparent bg-clip-text bg-gradient-to-br from-emerald-300 via-green-400 to-sky-400 sm:text-6xl md:text-7xl"
        style={{
          filter: "drop-shadow(0 10px 24px rgba(56, 189, 248, 0.25))",
        }}
      >
        {prefix}
        {display}
        {suffix}
      </div>
      <div className="mt-2 font-mono text-[11px] uppercase tracking-[.14em] text-[var(--muted)]">
        {label}
      </div>
    </div>
  );
}
