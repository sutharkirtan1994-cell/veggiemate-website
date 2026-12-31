"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "@/components/icons";
import { cn } from "@/lib/utils";

const EDGE_FADE =
  "linear-gradient(to bottom, transparent, #000 24%, #000 70%, transparent), linear-gradient(to right, transparent, #000 14%, #000 86%, transparent)";

/**
 * A silent looping background video at 70% strength, its edges dissolving into
 * the section's own background. No poster photo sits beneath it.
 *
 * It is fetched only as it nears the viewport, and pauses off-screen. On Data
 * Saver or a 2g/3g connection it waits for the visitor to press play.
 *
 * It ignores `prefers-reduced-motion` on purpose: Windows sets that when
 * "Animation effects" is off, which froze the film for many ordinary visitors.
 * The button is the pause control WCAG 2.2.2 asks for instead.
 */
export function AmbientVideo({ src, className }: { src: string; className?: string }) {
  const [load, setLoad] = useState(false);
  const [paused, setPaused] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const conn = (
      navigator as Navigator & {
        connection?: { saveData?: boolean; effectiveType?: string };
      }
    ).connection;
    if (conn?.saveData || /(^|-)(2g|3g)$/.test(conn?.effectiveType ?? "")) {
      setPaused(true);
      return;
    }

    const el = wrapRef.current;
    if (!el) return;
    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        near.disconnect();
        setLoad(true);
      },
      { rootMargin: "400px" },
    );
    near.observe(el);
    return () => near.disconnect();
  }, []);

  // Pause off-screen, and recover when scrolled back to or when the visitor
  // returns to a backgrounded tab.
  useEffect(() => {
    const v = videoRef.current;
    if (!load || paused || !v) return;

    const resume = () => {
      if (v.paused) void v.play().catch(() => {});
    };
    const io = new IntersectionObserver(
      ([entry]) => (entry.isIntersecting ? resume() : v.pause()),
      { threshold: 0.15 },
    );
    io.observe(v);

    const onVisible = () => {
      if (document.visibilityState === "visible") resume();
    };
    document.addEventListener("visibilitychange", onVisible);

    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [load, paused]);

  function toggle() {
    if (paused) {
      setLoad(true);
      void videoRef.current?.play().catch(() => {});
    } else {
      videoRef.current?.pause();
    }
    setPaused(!paused);
  }

  const label = paused ? "Play background video" : "Pause background video";

  return (
    <div ref={wrapRef} className={cn("absolute inset-0", className)}>
      {load && (
        <video
          ref={videoRef}
          src={src}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
          tabIndex={-1}
          className="absolute inset-0 h-full w-full object-cover opacity-70"
          style={{
            maskImage: EDGE_FADE,
            WebkitMaskImage: EDGE_FADE,
            maskComposite: "intersect",
            WebkitMaskComposite: "source-in",
          }}
        />
      )}
      <button
        type="button"
        onClick={toggle}
        aria-label={label}
        title={label}
        className="absolute right-5 top-5 z-10 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[var(--border)] bg-[var(--background)] text-foreground transition-colors duration-200 hover:border-[var(--gold)] hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring)]"
      >
        {paused ? <Play size={16} /> : <Pause size={16} />}
      </button>
    </div>
  );
}
