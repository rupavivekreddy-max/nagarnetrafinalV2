"use client";

import { useEffect, useRef } from "react";

/**
 * A category card with a looping "problem -> solved" video.
 * The video only plays while it is on screen (saves data and battery).
 */
export default function VideoCard({
  name,
  file,
  dept,
}: {
  name: string;
  file: string;
  dept: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const io = new IntersectionObserver(
      ([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()),
      { threshold: 0.35 }
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return (
    <div className="group overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm hover:shadow-xl hover:-translate-y-1 transition duration-300">
      <div className="relative aspect-[5/4] overflow-hidden bg-slate-200">
        <video
          ref={ref}
          src={`/videos/${file}.mp4`}
          poster={`/videos/${file}.jpg`}
          muted
          loop
          playsInline
          preload="none"
          className="h-full w-full object-cover group-hover:scale-105 transition duration-500"
        />
        <span className="absolute left-3 top-3 rounded-full bg-rose-600/90 px-2.5 py-0.5 text-[11px] font-bold text-white">Problem</span>
        <span className="absolute right-3 top-3 rounded-full bg-emerald-600/90 px-2.5 py-0.5 text-[11px] font-bold text-white">Solved</span>
      </div>
      <div className="p-4">
        <div className="font-bold">{name}</div>
        <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Sent to {dept}</div>
      </div>
    </div>
  );
}
