"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

/**
 * Leans its child toward the pointer in real perspective. Mouse only: on a
 * touchscreen there is no hover to answer, and a lean on tap reads as a glitch.
 * The outer box is what is measured, so the lean can never move its own target.
 */
export function Tilt({
  children,
  max = 7,
  className,
}: {
  children: ReactNode;
  /** Degrees at the edge. */
  max?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const box = ref.current;
      const card = box?.firstElementChild;
      if (!box || !card) return;
      const mm = gsap.matchMedia();

      mm.add("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
        const opts = { duration: 0.7, ease: "power3.out" };
        const rx = gsap.quickTo(card, "rotationX", opts);
        const ry = gsap.quickTo(card, "rotationY", opts);
        const move = (e: PointerEvent) => {
          const r = box.getBoundingClientRect();
          ry(((e.clientX - r.left) / r.width - 0.5) * 2 * max);
          rx(-((e.clientY - r.top) / r.height - 0.5) * 2 * max);
        };
        const leave = () => {
          rx(0);
          ry(0);
        };
        box.addEventListener("pointermove", move, { passive: true });
        box.addEventListener("pointerleave", leave);
        return () => {
          box.removeEventListener("pointermove", move);
          box.removeEventListener("pointerleave", leave);
        };
      });

      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={cn("[perspective:900px]", className)}>
      <div className="h-full [transform-style:preserve-3d]">{children}</div>
    </div>
  );
}
