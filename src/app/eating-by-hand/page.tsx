import type { Metadata } from "next";
import { ArrowRight } from "@/components/icons";
import { ButtonLink } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/badges";
import { Reveal } from "@/components/motion/reveal";

export const metadata: Metadata = {
  title: "Eating by Hand",
  description:
    "Why Indian food is traditionally eaten with the hand, not a fork.",
};

const FIVE_ELEMENTS = [
  {
    n: "01",
    finger: "Thumb",
    sanskrit: "Agni — Fire",
    body: "Does the real work at the end of each bite, sliding food cleanly onto the tongue without a finger ever entering the mouth.",
  },
  {
    n: "02",
    finger: "Index",
    sanskrit: "Vayu — Air",
    body: "Governs movement. Steadies soft food — idli, a potato pattie — and feels how much give it has before you commit to a bite.",
  },
  {
    n: "03",
    finger: "Middle",
    sanskrit: "Akasha — Space",
    body: "Forms the centre of the cradle, holding a mouthful's shape together with the index and ring fingers either side.",
  },
  {
    n: "04",
    finger: "Ring",
    sanskrit: "Prithvi — Earth",
    body: "The anchor. Pins bread flat to the plate so the other fingers are free to tear.",
  },
  {
    n: "05",
    finger: "Little finger",
    sanskrit: "Jal — Water",
    body: "Works with the heel of the palm to keep bread steady, and with it the meal's sense of moisture and balance.",
  },
];

const MUDRAS = [
  {
    name: "Samana (Mukula)",
    desc: "All five fingertips meet around one small, deliberate mouthful — the gesture used even at a baby's very first feeding.",
  },
  {
    name: "Ghronikah",
    desc: "A loose petal shape around a plum-sized bite of grain and vegetable, or dal scooped up with bread.",
  },
  {
    name: "Annabhakshana",
    desc: "Fingertips gather a modest portion at the base of the fingers, while the thumb pushes it cleanly onto the tongue.",
  },
  {
    name: "Kangulah",
    desc: "Just the thumb, index and middle finger, palm turned upward — for something slender, like a carrot or a drumstick.",
  },
  {
    name: "Kadambah",
    desc: "All five fingers curled around something round and firm — a mango, an apple, a laddu.",
  },
];

const CASCADE = [
  {
    n: "01",
    title: "Tactile telemetry",
    body: "Fingertip receptors read heat, softness and moisture the instant they touch the food — before any of it reaches the tongue.",
  },
  {
    n: "02",
    title: "Cephalic phase",
    body: "That signal alone primes saliva, stomach acid, digestive enzymes and bile — a meaningful share of what the body needs, before the first bite is even swallowed.",
  },
  {
    n: "03",
    title: "Satiety synchrony",
    body: "Hands naturally pause — pinching, folding, re-forming each bite — giving fullness hormones time to reach the brain before you've eaten past them.",
  },
  {
    n: "04",
    title: "Resident flora",
    body: "Properly washed hands carry harmless resident skin bacteria, not pathogens — a small, ordinary nudge to gut diversity, not a risk.",
  },
];

const RULES = [
  { sanskrit: "Ushnam ashniyat", rule: "Eat it warm, and freshly cooked" },
  { sanskrit: "Snigdham ashniyat", rule: "Include something unctuous, like ghee" },
  { sanskrit: "Matravat ashniyat", rule: "Eat the right amount, not to the brim" },
  { sanskrit: "Jeerne ashniyat", rule: "Wait until the last meal is actually digested" },
  { sanskrit: "Virya aviruddham ashniyat", rule: "Don't mix foods that work against each other" },
  { sanskrit: "Ishte deshe", rule: "Eat somewhere calm, off clean vessels" },
  { sanskrit: "Na atidrutam ashniyat", rule: "Don't eat too fast" },
  { sanskrit: "Na ativilambitam ashniyat", rule: "Don't eat too slowly either" },
  { sanskrit: "Ajalpan, ahasan, tanmana", rule: "No talking, no distraction, full attention" },
  { sanskrit: "Atmanam abhisamikshya", rule: "Know your own body before you fill it" },
];

const DOSHAS = [
  {
    name: "Vata — Space & Air",
    tastes: "Sweet, sour, salty",
    note: "Favours warm, freshly cooked, slightly oily food — it counters Vata's dry, cold, restless nature.",
  },
  {
    name: "Pitta — Fire & Water",
    tastes: "Sweet, bitter, astringent",
    note: "Favours cooling food. Too much spice, sourness or fried food just adds to Pitta's own heat.",
  },
  {
    name: "Kapha — Water & Earth",
    tastes: "Pungent, bitter, astringent",
    note: "Favours light, warm, lightly spiced food — heavy dairy and sweets only slow Kapha further.",
  },
];

const TECHNIQUES = [
  {
    dish: "Roti and naan",
    body: "The outer two fingers and the heel of the palm pin the bread flat against the plate. Thumb, index and middle finger pinch a bite near the edge and tear it off with a small twist, then fold it into a scoop for whatever it's about to carry.",
  },
  {
    dish: "Rice, dal and a full thali",
    body: "Rice and dal get mixed first, in small circles, right on the plate — partly to combine them, partly because the fingers are quietly checking the temperature. A neat mound is gathered onto the fingertips, and the thumb slides it onto the tongue.",
  },
  {
    dish: "Dosa and idli",
    body: "A crisp dosa tears cleanly along its own grain and folds in half into a sturdy, double-layered wedge, built to hold its shape through a dip in chutney or sambar. A soft idli gets pressed and divided the same way, thumb against fingertip.",
  },
  {
    dish: "Misal and Sev Usal pav",
    body: "The pav is torn one-handed, anchored by the smaller fingers so the other hand stays dry for water. Farsan gets pressed into the curry, the bread dipped for a second or two — long enough to take on flavour, not so long it falls apart.",
  },
  {
    dish: "Ragda Pattice",
    body: "The potato pattie is split open with the fingertips, drawing warm pea gravy into its cut side. The thumb sweeps crisp sev, onion and chutney on top, and all four fingertips gather underneath to lift the finished bite in one go.",
  },
];

const HYGIENE_STEPS = [
  {
    step: "Wash properly first",
    detail: "Soap and water — palms, backs of hands, between fingers and wrists — for a genuine 20 seconds",
  },
  {
    step: "Trim nails, remove rings",
    detail: "One less thing to trap moisture or food mid-meal",
  },
  {
    step: "One hand for food, one for water",
    detail: "Keeps anything greasy off a shared glass or serving dish",
  },
  {
    step: "Fingertips only, no licking mid-meal",
    detail: "The thumb delivers the bite; washing waits until the meal is actually finished",
  },
  {
    step: "Rinse, then a short walk",
    detail: "A rinse to clear the mouth, then something as simple as a short, unhurried walk",
  },
];

const POST_MEAL = [
  { practice: "Water with the meal", purpose: "Helps food move and mix as it's meant to" },
  { practice: "Rinsing the mouth after", purpose: "Keeps breath fresh, protects teeth" },
  { practice: "A pinch of fennel or clove", purpose: "Settles the palate once the meal is done" },
  { practice: "A short, unhurried walk", purpose: "Favoured over sitting still or lying straight down" },
];

export default function EatingByHandPage() {
  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="act-dark relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(65% 60% at 80% 10%, color-mix(in srgb, var(--gold) 14%, transparent) 0%, transparent 70%)",
          }}
        />
        <div className="shell relative py-28 md:py-40">
          <Eyebrow>Eating, the old way</Eyebrow>
          <h1 className="display-1 mt-8 max-w-4xl">
            Why we eat <span className="italic text-gold">with our hands.</span>
          </h1>
          <p className="lede prose-measure mt-12 text-muted-foreground">
            Not a lack of cutlery. A piece of physiology every Indian kitchen
            has quietly understood for three thousand years — one that modern
            research is only now catching up to.
          </p>
        </div>
      </section>

      {/* ---------- Five fingers, five elements ---------- */}
      <section className="shell py-24 md:py-32" aria-labelledby="elements">
        <Eyebrow>The hand as a map</Eyebrow>
        <h2 id="elements" className="display-2 mt-5 max-w-2xl">
          Five fingers, five elements.
        </h2>
        <p className="prose-measure mt-7 text-lg leading-relaxed text-muted-foreground">
          In Ayurveda, the hand mirrors the body. Each fingertip is tied to
          one of five elements, and when all five meet around a mouthful,
          that's not incidental — it's a specific gesture, used for almost
          every bite in an Indian meal, from a baby's first taste of rice to
          a wedding feast. The palm stays out of it entirely. Only the
          fingertips ever touch the food.
        </p>

        <div className="mt-16 grid gap-x-20 gap-y-16 lg:grid-cols-2">
          {FIVE_ELEMENTS.map((f) => (
            <Reveal key={f.n}>
              <p className="font-display text-6xl text-gold opacity-60 tabular-nums">
                {f.n}
              </p>
              <div className="rule my-7" />
              <h3 className="font-display text-3xl leading-tight">
                {f.finger}
                <span className="ml-3 text-lg font-sans font-normal text-muted-foreground">
                  {f.sanskrit}
                </span>
              </h3>
              <p className="prose-measure mt-5 text-lg leading-relaxed text-muted-foreground">
                {f.body}
              </p>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-20">
          <h3 className="font-display text-2xl">Five ways to hold a bite</h3>
          <p className="prose-measure mt-4 text-base leading-relaxed text-muted-foreground">
            Manual dining was never one crude grab. Classical etiquette sets
            out a specific hand posture for each texture of food.
          </p>
          <div className="mt-8 divide-y divide-[var(--border)]">
            {MUDRAS.map((m) => (
              <div key={m.name} className="flex flex-col gap-1 py-4 sm:flex-row sm:gap-8">
                <p className="font-display text-lg sm:w-56 sm:shrink-0">
                  {m.name}
                </p>
                <p className="text-muted-foreground">{m.desc}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* ---------- Why it works ---------- */}
      <section className="border-y border-[var(--border)] bg-[var(--muted)]">
        <div className="shell py-24 md:py-32">
          <Reveal>
            <Eyebrow>What the hand knows first</Eyebrow>
            <h2 className="display-2 mt-5 max-w-2xl">
              Digestion starts before the first bite.
            </h2>
            <p className="prose-measure mt-7 text-lg leading-relaxed text-muted-foreground">
              Fingertips carry some of the densest nerve endings in the body.
              They register heat, texture and moisture an instant before the
              tongue does, and that signal alone kicks off a meaningful share
              of the stomach acid and enzymes the body will use to break the
              meal down — before it's even been swallowed.
            </p>
            <p className="prose-measure mt-5 text-lg leading-relaxed text-muted-foreground">
              It's slower too, by design. A fork moves faster than a hand
              ever will, and that's the point: eating by hand naturally
              paces a meal to somewhere around fifteen to twenty minutes —
              close to the window the body actually needs to register that
              it's full, before more food arrives on top of it.
            </p>
          </Reveal>

          <Reveal className="mt-16 grid gap-x-12 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {CASCADE.map((c) => (
              <div key={c.n}>
                <p className="font-display text-4xl text-gold opacity-60 tabular-nums">
                  {c.n}
                </p>
                <div className="rule my-4" />
                <h3 className="font-display text-xl leading-tight">
                  {c.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {c.body}
                </p>
              </div>
            ))}
          </Reveal>

          <Reveal className="mt-20 grid gap-8 lg:grid-cols-2">
            <div className="rounded-sm border border-[var(--tertiary-border,var(--border))] bg-[var(--card)] p-8">
              <h3 className="font-display text-xl">
                Mindful, by hand — about 20 minutes
              </h3>
              <ul className="prose-measure mt-5 space-y-3 text-muted-foreground">
                <li>
                  Touch checks heat and texture, so nothing scalds and
                  digestion starts early.
                </li>
                <li>Smaller, self-limiting bites, shaped by the hand itself.</li>
                <li>Matches the window the body needs to register it's full.</li>
                <li>Keeps attention on the meal, not a screen.</li>
              </ul>
            </div>
            <div className="rounded-sm border border-[var(--border)] p-8">
              <h3 className="font-display text-xl">
                Rushed, by cutlery — about 9 minutes
              </h3>
              <ul className="prose-measure mt-5 space-y-3 text-muted-foreground">
                <li>No tactile check before the bite lands.</li>
                <li>
                  Larger mouthfuls, finished before fullness signals arrive.
                </li>
                <li>One hand free for a phone, which pulls focus from the meal.</li>
                <li>
                  Linked, in general, to lower satisfaction and poorer
                  digestion.
                </li>
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------- Ten rules ---------- */}
      <section className="shell py-24 md:py-32">
        <Reveal>
          <Eyebrow>Charaka Samhita</Eyebrow>
          <h2 className="display-2 mt-5 max-w-2xl">
            Ten rules older than the fork.
          </h2>
          <p className="prose-measure mt-7 text-lg leading-relaxed text-muted-foreground">
            Classical Ayurveda treats food as the first medicine, but it
            warns that even good food turns against you if it's eaten
            badly. None of this is about the hand alone — it's a whole
            manner of eating, and the hand is simply the part of it you can
            see.
          </p>

          <ul className="mt-10 grid gap-x-12 gap-y-0 sm:grid-cols-2">
            {RULES.map((r) => (
              <li
                key={r.sanskrit}
                className="flex items-baseline justify-between gap-6 border-b border-[var(--border)] py-3 text-sm sm:text-base"
              >
                <span className="italic text-muted-foreground">
                  {r.sanskrit}
                </span>
                <span className="text-right">{r.rule}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="mt-20 grid gap-14 lg:grid-cols-2">
          <div>
            <h3 className="font-display text-2xl">
              A stomach in three parts
            </h3>
            <p className="prose-measure mt-4 text-base leading-relaxed text-muted-foreground">
              One classical rule of thumb: fill a third with food, a third
              with liquid, and leave the last third empty. Not a diet rule —
              just room for things to actually move.
            </p>
            <div className="mt-6 flex h-12 overflow-hidden rounded-sm border border-[var(--border)] text-xs font-semibold">
              <div className="flex w-1/3 items-center justify-center bg-gold text-[var(--gold-foreground)]">
                Food
              </div>
              <div className="flex w-1/3 items-center justify-center bg-[var(--herb)] text-[var(--background)]">
                Liquid
              </div>
              <div className="flex w-1/3 items-center justify-center bg-[var(--muted)] text-muted-foreground">
                Left empty
              </div>
            </div>

            <h3 className="mt-12 font-display text-2xl">
              Which taste goes first
            </h3>
            <p className="prose-measure mt-4 text-base leading-relaxed text-muted-foreground">
              Sweet foods are the heaviest, so they're eaten first, while
              digestion is at its strongest — then sour and salty, then
              whatever is sharp, bitter or drying.
            </p>
            <p className="prose-measure mt-3 text-base text-muted-foreground">
              Sweet &amp; fruit → sour &amp; salty → pungent, bitter &amp;
              astringent.
            </p>
          </div>

          <div>
            <h3 className="font-display text-2xl">Know your own constitution</h3>
            <p className="prose-measure mt-4 text-base leading-relaxed text-muted-foreground">
              Ayurveda groups people into three constitutions, or doshas,
              each suited to different tastes and temperatures.
            </p>
            <div className="mt-6 divide-y divide-[var(--border)]">
              {DOSHAS.map((d) => (
                <div key={d.name} className="py-4">
                  <p className="font-display text-lg">{d.name}</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Favours: {d.tastes}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {d.note}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal className="mt-16 rounded-sm bg-[var(--muted)] p-8">
          <p className="font-display text-xl">
            Foods that work against each other
          </p>
          <p className="prose-measure mt-3 text-base leading-relaxed text-muted-foreground">
            A few combinations Ayurveda flags on their own, regardless of
            constitution: equal parts honey and ghee by weight, honey heated
            past the point it stays raw, oil reheated again and again, and
            eating a fresh meal before the last one is actually digested.
          </p>
        </Reveal>
      </section>

      {/* ---------- How we eat each dish ---------- */}
      <section className="border-y border-[var(--border)] bg-[var(--muted)]">
        <div className="shell py-24 md:py-32">
          <Reveal>
            <Eyebrow>On this menu</Eyebrow>
            <h2 className="display-2 mt-5 max-w-2xl">
              It changes with the dish.
            </h2>
            <p className="prose-measure mt-7 text-lg leading-relaxed text-muted-foreground">
              None of it ever touches the palm. That isn't a rule kept for
              show — it's the difference between eating and just getting
              food into your mouth.
            </p>
          </Reveal>

          <Reveal className="mt-14 grid gap-x-16 gap-y-10 lg:grid-cols-2">
            {TECHNIQUES.map((t) => (
              <div key={t.dish}>
                <h3 className="font-display text-xl">{t.dish}</h3>
                <p className="prose-measure mt-3 text-base leading-relaxed text-muted-foreground">
                  {t.body}
                </p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ---------- Hygiene ---------- */}
      <section className="shell py-24 md:py-32">
        <Reveal>
          <Eyebrow>The honest part</Eyebrow>
          <h2 className="display-2 mt-5 max-w-2xl">
            Clean hands, not clean cutlery.
          </h2>
          <p className="prose-measure mt-7 text-lg leading-relaxed text-muted-foreground">
            This was never hands versus forks — it's about which one you
            actually know the history of. Done properly, it is no less
            clean than cutlery, and a good deal more honest about where
            your food has actually been.
          </p>
        </Reveal>

        <Reveal className="mt-14 grid gap-14 lg:grid-cols-2">
          <ul className="divide-y divide-[var(--border)]">
            {HYGIENE_STEPS.map((h, i) => (
              <li key={h.step} className="flex gap-5 py-4">
                <span className="font-display text-xl text-gold opacity-70 tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <p className="font-medium">{h.step}</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {h.detail}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <div>
            <h3 className="font-display text-xl">After the meal</h3>
            <ul className="mt-5 divide-y divide-[var(--border)]">
              {POST_MEAL.map((p) => (
                <li
                  key={p.practice}
                  className="flex items-baseline justify-between gap-6 py-3 text-sm sm:text-base"
                >
                  <span>{p.practice}</span>
                  <span className="text-right text-muted-foreground">
                    {p.purpose}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-muted-foreground">
              Anyone with an open cut, a skin infection on the hands, or a
              weakened immune system should reach for cutlery instead, until
              healed.
            </p>
          </div>
        </Reveal>
      </section>

      {/* ---------- Sources ---------- */}
      <section className="shell pb-4">
        <Reveal>
          <p className="eyebrow text-muted-foreground">Sources</p>
          <p className="prose-measure mt-3 text-sm leading-relaxed text-muted-foreground">
            Drawn from classical Ayurvedic texts — the Charaka Samhita and
            Sushruta Samhita — alongside modern writing on digestion, eating
            pace and hand hygiene. Shared here as tradition and general
            interest, not medical advice.
          </p>
        </Reveal>
      </section>

      {/* ---------- The single CTA ---------- */}
      <Reveal as="section" className="shell py-24 text-center md:py-32">
        <p className="display-3 mx-auto max-w-2xl font-display leading-snug">
          Wash up. Skip the fork.
        </p>
        <p className="lede mx-auto mt-7 max-w-lg text-muted-foreground">
          Let your fingers do what your tongue can&apos;t — feel it before
          you taste it.
        </p>
        <ButtonLink href="/order" variant="gold" size="lg" className="mt-10">
          Pre-order the platter
          <ArrowRight size={18} />
        </ButtonLink>
      </Reveal>
    </>
  );
}
