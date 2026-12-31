"use client";

import { useState } from "react";
import { Check, Sprout } from "@/components/icons";
import { cn } from "@/lib/utils";

type GuessId = "months" | "years20" | "years400";

const GUESSES: { id: GuessId; label: string }[] = [
  { id: "months", label: "A few months" },
  { id: "years20", label: "About 20 years" },
  { id: "years400", label: "400+ years" },
];

const CORRECT: GuessId = "years400";

/**
 * Guess first, then watch the bars — the point lands harder once you've
 * committed to an answer than if the bars just autoplayed on scroll.
 */
export function CompostRace() {
  const [guess, setGuess] = useState<GuessId | null>(null);
  const [started, setStarted] = useState(false);
  const [runKey, setRunKey] = useState(0);

  function pick(id: GuessId) {
    setGuess(id);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => setStarted(true));
    });
  }

  function playAgain() {
    setStarted(false);
    setGuess(null);
    setRunKey((k) => k + 1);
  }

  return (
    <div key={runKey} className="mt-10 max-w-2xl">
      {!guess ? (
        <div className="fade-in-fast">
          <p className="text-lg font-medium">
            Quick guess — how long does a plastic fork take to break down?
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            {GUESSES.map((g) => (
              <button
                key={g.id}
                type="button"
                onClick={() => pick(g.id)}
                className="inline-flex min-h-11 cursor-pointer items-center rounded-full border border-[var(--border)] px-5 py-2.5 text-sm font-medium transition-colors hover:border-gold hover:text-gold"
              >
                {g.label}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="fade-in-fast">
          <p className="flex items-center gap-2 text-lg font-medium">
            {guess === CORRECT ? (
              <>
                <Check size={18} className="text-herb" />
                Spot on — 400-plus years.
              </>
            ) : (
              <>It's actually 400-plus years. Genuinely that long.</>
            )}
          </p>

          <div className="mt-7 space-y-7">
            <div>
              <div className="flex items-baseline justify-between gap-4 text-sm">
                <span className="font-medium">Our leaf spoon</span>
                <span className="text-muted-foreground">
                  ~90 days — fully composted
                </span>
              </div>
              <div className="mt-2 h-4 overflow-hidden rounded-full bg-[var(--muted)]">
                <div
                  className="h-full rounded-full bg-herb transition-[width] duration-[1800ms] ease-out"
                  style={{ width: started ? "100%" : "0%" }}
                />
              </div>
            </div>

            <div>
              <div className="flex items-baseline justify-between gap-4 text-sm">
                <span className="font-medium">A plastic fork</span>
                <span className="text-muted-foreground">
                  400+ years — still here
                </span>
              </div>
              <div className="mt-2 h-4 overflow-hidden rounded-full bg-[var(--muted)]">
                <div
                  className="h-full rounded-full bg-chilli transition-[width] duration-[1800ms] ease-out"
                  style={{ width: started ? "1%" : "0%" }}
                />
              </div>
            </div>
          </div>

          <p className="prose-measure mt-6 text-sm leading-relaxed text-muted-foreground">
            Same stretch of time for both bars. One's basically gone; the
            other has barely started — and won't finish in your lifetime, or
            your grandchildren's.
          </p>

          <p
            className={cn(
              "prose-measure mt-5 flex items-start gap-2 rounded-sm bg-[var(--muted)] px-5 py-4 text-sm leading-relaxed",
            )}
          >
            <Sprout size={18} className="mt-0.5 shrink-0 text-herb" />
            <span>
              <span className="font-semibold text-foreground">
                This is the actual reason, not a marketing line —{" "}
              </span>
              <span className="text-muted-foreground">
                every leaf spoon we hand out is one plastic fork fewer in
                the ground in the year 2426.
              </span>
            </span>
          </p>

          <button
            type="button"
            onClick={playAgain}
            className="eyebrow mt-5 inline-flex min-h-11 cursor-pointer items-center text-gold hover:underline"
          >
            Try again ↻
          </button>
        </div>
      )}
    </div>
  );
}
