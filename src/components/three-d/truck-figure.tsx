"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { cn } from "@/lib/utils";

/**
 * The isometric truck. Its engine is only fetched as the figure nears the
 * viewport, so nobody pays for it on first load. The engine itself handles
 * reduced motion and sleeps while off-screen.
 */
export function TruckFigure({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = ref.current;
    if (!stage) return;
    let destroy = () => {};
    let gone = false;

    const io = new IntersectionObserver(
      async ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const [{ default: HL }, { mountTruck }] = await Promise.all([
          import("./hairline-kernel"),
          import("./truck"),
        ]);
        if (gone) return;
        HL.inject(document);
        const svg = HL.mk("svg", { viewBox: "70 40 260 220", "aria-hidden": "true" }, stage);
        const figure = mountTruck({ stage, svg, read: { textContent: "" } }, 104);
        destroy = () => {
          figure.destroy();
          svg.remove();
        };
      },
      { rootMargin: "300px" },
    );
    io.observe(stage);

    return () => {
      gone = true;
      io.disconnect();
      destroy();
    };
  }, []);

  return (
    <div
      ref={ref}
      data-hairline="truck"
      role="img"
      aria-label="Line drawing of the food truck with its serving hatch open."
      className={cn("w-full", className)}
      style={
        {
          aspectRatio: "260 / 220",
          "--hairline-plate": "var(--background)",
          "--hairline-hi": "var(--gold)",
          "--hairline-edge": "color-mix(in srgb, var(--foreground) 78%, var(--background))",
          "--hairline-mid": "color-mix(in srgb, var(--foreground) 50%, var(--background))",
          "--hairline-lo": "color-mix(in srgb, var(--foreground) 26%, var(--background))",
          "--hairline-stroke": "1.4",
        } as CSSProperties
      }
    />
  );
}
