"use client";

import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Leaf } from "@/components/icons";
import { LeafObject, type LeafShape } from "@/components/three-d/leaf-object";
import { cn } from "@/lib/utils";

type LeafColor = "gold" | "herb" | "chilli";

interface LeafOption {
  shape: LeafShape;
  name: string;
  used: string;
  body: string;
  fact: string;
  color: LeafColor;
}

const LEAVES: LeafOption[] = [
  {
    name: "Areca Palm Leaf",
    shape: "spoon",
    used: "Plates & spoons",
    body: "Heat-pressed from the fallen sheaths of the areca palm — not the nut, not a living leaf. Sturdy enough to sit in a hot curry without going soft, and taste-neutral, so it never fights the food.",
    fact: "Each sheath falls from the tree on its own. Nothing is cut to make one of these.",
    color: "gold",
  },
  {
    name: "Sal Leaf",
    shape: "plate",
    used: "Plates",
    body: "Broad, naturally rigid leaves gathered by forest communities in eastern India, hand-stitched into shape and pressed flat under heat. What most of our mains get served on.",
    fact: "Every plate is stitched by hand, leaf by leaf — no two are perfectly identical.",
    color: "herb",
  },
  {
    name: "Siali Leaf",
    shape: "bowl",
    used: "Bowls & curries",
    body: "A lighter, more flexible leaf from the same region, stitched into bowls shaped to hold a gravy or chutney without buckling.",
    fact: "Flexible enough to fold and shape before pressing, which is exactly what makes it bowl-shaped instead of flat.",
    color: "chilli",
  },
];

export function LeafPicker() {
  const [active, setActive] = useState(0);
  const [touched, setTouched] = useState(false);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const leaf = LEAVES[active];

  function go(i: number) {
    const next = (i + LEAVES.length) % LEAVES.length;
    setActive(next);
    setTouched(true);
    tabRefs.current[next]?.focus();
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      go(active + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(active - 1);
    }
  }

  return (
    <div>
      <div
        className="flex flex-wrap gap-3"
        role="tablist"
        aria-label="Choose a leaf to learn about"
        onKeyDown={onKeyDown}
      >
        {LEAVES.map((l, i) => (
          <button
            key={l.name}
            ref={(el) => {
              tabRefs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`leaf-tab-${i}`}
            aria-controls="leaf-panel"
            tabIndex={i === active ? 0 : -1}
            aria-selected={i === active}
            onClick={() => go(i)}
            style={
              i === active
                ? {
                    borderColor: `var(--${l.color})`,
                    color: `var(--${l.color})`,
                    backgroundColor: `color-mix(in srgb, var(--${l.color}) 14%, transparent)`,
                  }
                : undefined
            }
            className={cn(
              "inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-medium transition-all duration-200",
              i === active
                ? ""
                : "border-[var(--border)] text-muted-foreground hover:border-gold hover:text-gold",
              i === 0 && !touched ? "invite-pulse" : "",
            )}
          >
            <Leaf size={16} />
            {l.name}
          </button>
        ))}
      </div>

      <div
        id="leaf-panel"
        role="tabpanel"
        aria-labelledby={`leaf-tab-${active}`}
        className="mt-10 grid items-center gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-16"
      >
        <div key={leaf.shape} className="lg:order-last">
          <LeafObject shape={leaf.shape} />
        </div>
      <div key={active} className="fade-in-fast max-w-2xl">
        <p className="eyebrow" style={{ color: `var(--${leaf.color})` }}>
          {leaf.used}
        </p>
        <h3 className="mt-2 font-display text-3xl leading-tight">
          {leaf.name}
        </h3>
        <p className="prose-measure mt-4 text-lg leading-relaxed text-muted-foreground">
          {leaf.body}
        </p>
        <p className="prose-measure mt-6 rounded-sm bg-[var(--muted)] px-5 py-4 text-sm leading-relaxed">
          <span className="font-semibold text-foreground">Did you know — </span>
          <span className="text-muted-foreground">{leaf.fact}</span>
        </p>

        <div className="mt-6 flex items-center gap-4">
          <button
            type="button"
            onClick={() => go(active - 1)}
            aria-label="Previous leaf"
            className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-full border border-[var(--border)] text-muted-foreground transition-colors hover:border-gold hover:text-gold"
          >
            <ArrowLeft size={16} />
          </button>

          <div className="flex gap-1.5" aria-hidden="true">
            {LEAVES.map((l, i) => (
              <span
                key={l.name}
                className="h-1.5 w-5 rounded-full transition-colors duration-200"
                style={{
                  backgroundColor:
                    i === active ? `var(--${l.color})` : "var(--border)",
                }}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => go(active + 1)}
            aria-label="Next leaf"
            className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-full border border-[var(--border)] text-muted-foreground transition-colors hover:border-gold hover:text-gold"
          >
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
      </div>
    </div>
  );
}
