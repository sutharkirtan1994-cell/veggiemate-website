"use client";

import { useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowLeft, ArrowRight } from "@/components/icons";

gsap.registerPlugin(useGSAP);

export interface OrbitPlate {
  slug: string;
  name: string;
  price: string;
  src: string;
  width: number;
  height: number;
  alt: string;
}

/** Where a plate sits when it is `turns` of the ring away from the front. */
function pose(turns: number) {
  const a = turns * Math.PI * 2;
  const depth = (1 - Math.cos(a)) / 2; // 0 at the front, 1 at the back
  return {
    x: Math.sin(a) * 46, // % of the plate's own width
    y: -depth * 62, // % of its height: farther plates sit higher, as on a table
    z: -depth * 620,
    shade: 1 - depth * 0.55,
  };
}

function css(turns: number): CSSProperties {
  const p = pose(turns);
  return {
    transform: `translate3d(${p.x.toFixed(2)}%, ${p.y.toFixed(2)}%, ${p.z.toFixed(1)}px)`,
    filter: `brightness(${p.shade.toFixed(3)})`,
  };
}

const wrap = (i: number, n: number) => ((i % n) + n) % n;

/**
 * Real plates of food on a turning ring, in true perspective.
 *
 * It moves only when asked: one turn on arrival, then arrows, a drag, or a tap
 * on a plate behind. Nothing loops. The poses are written into the markup, so
 * the composition is complete before any script runs.
 */
export function PlateOrbit({ plates }: { plates: OrbitPlate[] }) {
  const n = plates.length;
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const items = useRef<(HTMLDivElement | null)[]>([]);
  const turn = useRef({ v: 0 });
  const target = useRef(0);
  const drag = useRef<{ x: number; v: number; moved: boolean } | null>(null);
  const [front, setFront] = useState(0);
  const plate = plates[front];

  function render() {
    items.current.forEach((el, i) => {
      if (el) Object.assign(el.style, css(i / n - turn.current.v));
    });
  }

  function goTo(step: number) {
    target.current = step;
    setFront(wrap(step, n));
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    gsap.to(turn.current, {
      v: step / n,
      duration: still ? 0 : 1.1,
      ease: "expo.out",
      overwrite: true,
      onUpdate: render,
    });
  }

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          turn.current,
          { v: -0.6 },
          { v: 0, duration: 2, ease: "expo.out", onUpdate: render },
        );
      });
      mm.add("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
        const opts = { duration: 1.1, ease: "power3.out" };
        const rx = gsap.quickTo(stage.current, "rotationX", opts);
        const ry = gsap.quickTo(stage.current, "rotationY", opts);
        const move = (e: PointerEvent) => {
          ry((e.clientX / window.innerWidth - 0.5) * 12);
          rx(-(e.clientY / window.innerHeight - 0.5) * 8);
        };
        window.addEventListener("pointermove", move, { passive: true });
        return () => window.removeEventListener("pointermove", move);
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} role="group" aria-label="Three of our chaats">
      <div
        className="relative cursor-grab touch-pan-y select-none pt-[22%] [perspective:1100px] active:cursor-grabbing"
        onPointerDown={(e) => {
          gsap.killTweensOf(turn.current);
          drag.current = { x: e.clientX, v: turn.current.v, moved: false };
        }}
        onPointerMove={(e) => {
          const d = drag.current;
          if (!d) return;
          const dx = e.clientX - d.x;
          if (!d.moved && Math.abs(dx) < 6) return;
          if (!d.moved) e.currentTarget.setPointerCapture(e.pointerId);
          d.moved = true;
          turn.current.v = d.v - dx / (e.currentTarget.clientWidth * 1.8);
          render();
        }}
        onPointerUp={(e) => {
          const d = drag.current;
          drag.current = null;
          if (!d) return;
          if (d.moved) {
            // A short flick still counts as "next".
            const dx = e.clientX - d.x;
            const near = Math.round(turn.current.v * n);
            goTo(near === target.current && Math.abs(dx) > 40 ? near - Math.sign(dx) : near);
            return;
          }
          const hit = (e.target as HTMLElement).closest<HTMLElement>("[data-plate]");
          const i = hit ? Number(hit.dataset.plate) : front;
          const diff = wrap(i - target.current, n);
          goTo(target.current + (diff > n / 2 ? diff - n : diff));
        }}
        onPointerCancel={() => {
          drag.current = null;
          goTo(target.current);
        }}
      >
        <div
          ref={stage}
          className="relative mx-auto w-[84%] [transform-style:preserve-3d]"
          style={{ aspectRatio: "1043 / 760" }}
        >
          {/* The table: one gold hairline ring, lying flat under the plates. */}
          <div
            aria-hidden="true"
            className="absolute left-[-14%] top-[-8%] aspect-square w-[128%] rounded-full border border-[color-mix(in_srgb,var(--gold)_38%,transparent)] [transform:translateZ(-310px)_rotateX(74deg)]"
            style={{
              background:
                "radial-gradient(closest-side, color-mix(in srgb, var(--gold) 20%, transparent), transparent)",
            }}
          />
          {plates.map((p, i) => (
            <div
              key={p.slug}
              data-plate={i}
              ref={(el) => {
                items.current[i] = el;
              }}
              className="absolute inset-0 flex items-end will-change-transform"
              style={css(i / n)}
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-[8%] bottom-[-5%] h-[26%] rounded-[50%] bg-black/70 blur-2xl"
              />
              <Image
                src={p.src}
                alt={p.alt}
                width={p.width}
                height={p.height}
                priority
                draggable={false}
                sizes="(min-width: 1024px) 42vw, 84vw"
                className="relative h-auto w-full"
              />
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 flex items-center justify-between gap-4 lg:mt-10">
        <button type="button" onClick={() => goTo(target.current - 1)} className={ARROW}>
          <ArrowLeft size={18} />
          <span className="sr-only">Previous dish</span>
        </button>
        <p aria-live="polite" className="text-center">
          <Link
            href={`/menu/${plate.slug}`}
            className="inline-flex min-h-11 items-baseline gap-3 py-2 font-display text-2xl transition-colors duration-200 hover:text-gold"
          >
            {plate.name}
            <span className="text-lg tabular-nums text-gold">{plate.price}</span>
          </Link>
        </p>
        <button type="button" onClick={() => goTo(target.current + 1)} className={ARROW}>
          <ArrowRight size={18} />
          <span className="sr-only">Next dish</span>
        </button>
      </div>
    </div>
  );
}

const ARROW =
  "inline-flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--input)] transition-colors duration-200 hover:border-[var(--gold)] hover:text-gold";
