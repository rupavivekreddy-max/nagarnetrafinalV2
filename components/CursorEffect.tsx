"use client";

import { useEffect, useRef } from "react";

/**
 * Cursor animation: a soft glowing "eye" ring that follows the mouse,
 * grows over buttons/links, and sends a ripple on every click.
 * Disabled automatically on touch screens and for users who prefer reduced motion.
 */
export default function CursorEffect() {
  const ring = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || calm || !ring.current || !dot.current) return;

    const r = ring.current, d = dot.current;
    let x = -100, y = -100, rx = -100, ry = -100, raf = 0;

    const move = (e: MouseEvent) => {
      x = e.clientX; y = e.clientY;
      d.style.opacity = r.style.opacity = "1";
      d.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
      const el = e.target as HTMLElement | null;
      const hot = !!el?.closest("a, button, select, input, textarea, label, [role=button]");
      r.dataset.hot = hot ? "1" : "0";
    };
    const loop = () => {
      rx += (x - rx) * 0.15; ry += (y - ry) * 0.15;
      const s = r.dataset.hot === "1" ? 1.8 : 1;
      r.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%) scale(${s})`;
      raf = requestAnimationFrame(loop);
    };
    const click = (e: MouseEvent) => {
      const p = document.createElement("span");
      p.className = "nn-ripple";
      p.style.left = e.clientX + "px";
      p.style.top = e.clientY + "px";
      document.body.appendChild(p);
      setTimeout(() => p.remove(), 700);
    };
    const leave = () => { d.style.opacity = r.style.opacity = "0"; };

    window.addEventListener("mousemove", move);
    window.addEventListener("click", click);
    document.addEventListener("mouseleave", leave);
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("click", click);
      document.removeEventListener("mouseleave", leave);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div ref={ring} className="nn-ring" aria-hidden />
      <div ref={dot} className="nn-dot" aria-hidden />
    </>
  );
}
