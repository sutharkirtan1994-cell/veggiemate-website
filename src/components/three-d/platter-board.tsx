"use client";

import { useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export interface BoardDish {
  slug: string;
  name: string;
  note: string;
  src?: string;
}

/**
 * How each photograph is cropped to its bowl: the bowl's centre as a fraction
 * of the photo, the photo's width as a multiple of the disc, and its aspect.
 */
const CROP: Record<string, { x: number; y: number; w: number; ar: number }> = {
  "sev-usal": { x: 0.36, y: 0.445, w: 1.72, ar: 1 },
  "misal-pav": { x: 0.4, y: 0.545, w: 2.15, ar: 0.75 },
  "raj-kachori": { x: 0.51, y: 0.44, w: 1.36, ar: 1 },
  "jhaal-muri": { x: 0.53, y: 0.4, w: 2.25, ar: 769 / 634 },
  "dahi-puri": { x: 0.5, y: 0.505, w: 1.24, ar: 1 },
  "ragda-pattice": { x: 0.5, y: 0.5, w: 1.62, ar: 1 },
};

/**
 * The platter as an object: a round board lying in perspective with the dishes
 * standing off it. Scrolling turns it, and naming a dish in the list lifts
 * that dish. The board is decorative; the list carries all the information.
 */
export function PlatterBoard({ dishes }: { dishes: BoardDish[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const board = useRef<HTMLDivElement>(null);
  const [lifted, setLifted] = useState<string | null>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          board.current,
          { "--spin": "-50deg" },
          {
            "--spin": "30deg",
            ease: "none",
            scrollTrigger: {
              trigger: ref.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <div ref={ref}>
      <div aria-hidden="true" className="relative mx-auto max-w-[36rem] [perspective:1300px]">
        <div
          ref={board}
          className="relative mx-auto aspect-square w-[92%] rounded-full [transform-style:preserve-3d]"
          style={
            {
              "--spin": "-10deg",
              marginBlock: "-9% -7%",
              transform: "rotateX(48deg) rotateZ(var(--spin))",
              background:
                "radial-gradient(circle at 50% 45%, #4a361d 0%, #2c1f10 62%, #1c140b 100%)",
              border: "1px solid color-mix(in srgb, var(--gold) 45%, transparent)",
              boxShadow:
                "0 0 0 10px #22180c, 0 0 0 11px color-mix(in srgb, var(--gold) 28%, transparent), 0 50px 90px -10px rgba(0,0,0,.8)",
            } as CSSProperties
          }
        >
          {dishes.map((dish, i) => {
            const a = (i / dishes.length) * Math.PI * 2 - Math.PI / 2;
            const crop = CROP[dish.slug] ?? { x: 0.5, y: 0.5, w: 1.3, ar: 1 };
            const up = lifted === dish.slug;
            const h = crop.w / crop.ar;
            return (
              <div
                key={dish.slug}
                className="absolute aspect-square w-[31%] [transform-style:preserve-3d]"
                style={{
                  left: `${50 + Math.cos(a) * 32.5 - 15.5}%`,
                  top: `${50 + Math.sin(a) * 32.5 - 15.5}%`,
                }}
              >
                {/* Shadow stays on the board while the plate leaves it. */}
                <span
                  className="absolute inset-[4%] rounded-full bg-black blur-md transition-opacity duration-[680ms]"
                  style={{ opacity: up ? 0.35 : 0.7 }}
                />
                <span
                  className="absolute inset-0 overflow-hidden rounded-full transition-transform duration-[680ms] [transition-timing-function:var(--ease-lux)]"
                  style={{
                    transform: `translateZ(${up ? 84 : 22}px) scale(${up ? 1.1 : 1}) rotateZ(calc(var(--spin) * -1))`,
                    border: "clamp(3px, 0.5vw, 6px) solid #cdb084",
                  }}
                >
                  {dish.src && (
                    <Image
                      src={dish.src}
                      alt=""
                      width={400}
                      height={Math.round(400 / crop.ar)}
                      sizes="380px"
                      className="absolute max-w-none"
                      style={{
                        width: `${crop.w * 100}%`,
                        height: `${h * 100}%`,
                        left: `${50 - crop.x * crop.w * 100}%`,
                        top: `${50 - crop.y * h * 100}%`,
                      }}
                    />
                  )}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <h3 className="eyebrow relative mt-10 text-muted-foreground">On the board</h3>
      <ul className="relative mt-4" onPointerLeave={() => setLifted(null)}>
        {dishes.map((dish) => (
          <li
            key={dish.slug}
            onPointerEnter={() => setLifted(dish.slug)}
            className={cn(
              "flex flex-col gap-1 border-b border-[var(--border)] py-3.5 transition-colors duration-200 sm:flex-row sm:items-baseline sm:gap-5",
              lifted === dish.slug && "border-[var(--gold)]",
            )}
          >
            <span
              className={cn(
                "font-display text-xl transition-colors duration-200 sm:w-[11rem] sm:shrink-0",
                lifted === dish.slug && "text-gold",
              )}
            >
              {dish.name}
            </span>
            <span className="text-sm text-muted-foreground">{dish.note}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
