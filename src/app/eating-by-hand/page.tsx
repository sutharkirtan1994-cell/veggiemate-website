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
              A roti gets pinched and torn, the outer two fingers anchoring
              it to the plate while the thumb and first two fingers tear a
              piece and fold it into a small scoop. Rice and dal get mixed
              first — checked for heat by touch — then gathered onto the
              fingertips and posted onto the tongue with the thumb. A dosa
              snaps cleanly along its crisp grain and folds into a sturdy
              wedge built for dipping. None of it ever touches the palm.
              That isn't a rule kept for show — it's the difference between
              eating and just getting food into your mouth.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ---------- Hygiene, briefly ---------- */}
      <section className="shell py-24 md:py-32">
        <Reveal>
          <Eyebrow>The honest part</Eyebrow>
          <h2 className="display-2 mt-5 max-w-2xl">
            Clean hands, not clean cutlery.
          </h2>
          <p className="prose-measure mt-7 text-lg leading-relaxed text-muted-foreground">
            This was never hands versus forks — it's about which one you
            actually know the history of. Wash properly before the meal
            starts, keep one hand for food and the other for water, and
            don't wash until the last bite is done. Done that way, it is no
            less clean than cutlery, and a good deal more honest about
            where your food has actually been.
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
