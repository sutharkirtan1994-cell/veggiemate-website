import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight } from "@/components/icons";
import { ButtonLink } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/badges";
import { Reveal } from "@/components/motion/reveal";
import { Tilt } from "@/components/three-d/tilt";
import { LeafPicker } from "@/components/sections/leaf-picker";
import { CompostRace } from "@/components/sections/compost-race";

export const metadata: Metadata = {
  title: "Served on Leaves",
  description:
    "The plates, bowls and spoons we use — areca palm, sal and siali leaf, not plastic.",
};

export default function ServedOnLeavesPage() {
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
        <div className="shell relative grid items-center gap-14 py-20 lg:grid-cols-[1.15fr_1fr] lg:py-24">
          <div>
          <Eyebrow>No plastic, ever</Eyebrow>
          <h1 className="display-1 mt-8 max-w-4xl">
            Served <span className="italic text-gold">on leaves.</span>
          </h1>
          <p className="lede prose-measure mt-12 text-muted-foreground">
            Every plate, bowl and spoon here started as a leaf — fallen from
            an areca palm, or gathered from a sal or siali tree in eastern
            India — pressed or stitched into shape, and built to go straight
            back into the ground once the meal is done.
          </p>
          </div>
          <Tilt max={12} className="mx-auto w-[92%] max-w-[36rem]">
            <Image
              src="/leaves/areca-plates.webp"
              alt="A stack of round areca palm leaf plates with one leaning against it, each with its own brown and gold leaf grain."
              width={1185}
              height={876}
              priority
              sizes="(min-width: 1024px) 36rem, 92vw"
              className="h-auto w-full drop-shadow-2xl"
            />
          </Tilt>
        </div>
      </section>

      {/* ---------- Three leaves ---------- */}
      <section className="shell overflow-x-clip py-24 md:py-32" aria-labelledby="leaves">
        <Eyebrow>Three leaves, three jobs</Eyebrow>
        <h2 id="leaves" className="display-2 mt-5 max-w-2xl">
          Not one material doing everything.
        </h2>
        <p className="prose-measure mt-7 text-lg leading-relaxed text-muted-foreground">
          Each one is suited to what it carries — a stiffer leaf for a plate
          that has to hold its shape, a more flexible one for a bowl, a
          pressed one for a spoon that has to survive a few minutes in hot
          gravy. Tap one to see what it does.
        </p>

        <div className="mt-14">
          <LeafPicker />
        </div>
      </section>

      {/* ---------- How it's made ---------- */}
      <section className="border-y border-[var(--border)] bg-[var(--muted)]">
        <div className="shell grid items-center gap-14 py-24 md:py-32 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
          <Reveal>
            <Eyebrow>Stitched, not stapled</Eyebrow>
            <h2 className="display-2 mt-5 max-w-2xl">
              No plastic lining. No glue. No staples.
            </h2>
            <p className="prose-measure mt-7 text-lg leading-relaxed text-muted-foreground">
              A sal or siali plate starts as whole leaves, hand-stitched
              together with slivers of natural fibre, then pressed into
              shape under heat — the shape holds because of the pressing,
              not because of anything synthetic added to it. An areca plate
              or spoon goes through the same idea in one step: heat and pressure,
              nothing else.
            </p>
            <p className="prose-measure mt-5 text-lg leading-relaxed text-muted-foreground">
              Nothing is bleached, coated or chemically treated. What you're
              holding is still, structurally, a leaf.
            </p>
          </Reveal>
          <Reveal>
            <Image
              src="/leaves/green-leaf-plates.webp"
              alt="Four round plates pressed from overlapping green and brown leaves, with the leaf veins and small stitches still visible."
              width={1037}
              height={1048}
              sizes="(min-width: 1024px) 34rem, 92vw"
              className="mx-auto h-auto w-full max-w-[34rem] drop-shadow-xl"
            />
          </Reveal>
        </div>
      </section>

      {/* ---------- Built to hold a real meal ---------- */}
      <section className="shell py-24 md:py-32">
        <Reveal>
          <Eyebrow>Not as flimsy as it looks</Eyebrow>
          <h2 className="display-2 mt-5 max-w-2xl">
            Built to hold a real meal.
          </h2>
          <p className="prose-measure mt-7 text-lg leading-relaxed text-muted-foreground">
            A hot sev usal, a gravy-soaked ragda pattice, a chutney that
            needs to stay put — this isn't flimsy picnic ware. A sal or
            siali plate holds hot, wet food for a few hours without
            softening or leaking through, and the whole range survives the
            freezer if something needs to be kept rather than served
            straight away.
          </p>
        </Reveal>
      </section>

      {/* ---------- Back to the earth ---------- */}
      <section className="border-y border-[var(--border)] bg-[var(--muted)]">
        <div className="shell py-24 md:py-32">
          <Reveal>
            <Eyebrow>What happens after</Eyebrow>
            <h2 className="display-2 mt-5 max-w-2xl">
              Back to the earth in weeks, not centuries.
            </h2>
            <p className="prose-measure mt-7 text-lg leading-relaxed text-muted-foreground">
              A plastic fork takes centuries to break down, and most of it
              never fully does — it just gets smaller. A leaf plate or an
              areca spoon, composted at home, is typically gone in about
              sixty to ninety days. Have a guess before you look:
            </p>
          </Reveal>

          <CompostRace />

          <Reveal>
            <p className="mt-10 max-w-2xl text-sm text-muted-foreground">
              That ninety-day figure is our supplier's own, for home
              composting — not an independent lab test. Treat it as a
              realistic guide, not a guarantee. The four-hundred-year figure
              for plastic is a widely cited estimate, not an exact count.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ---------- Who it supports ---------- */}
      <section className="shell py-24 md:py-32">
        <Reveal>
          <Eyebrow>Who it supports</Eyebrow>
          <h2 className="display-2 mt-5 max-w-2xl">
            A craft, not a factory line.
          </h2>
          <p className="prose-measure mt-7 text-lg leading-relaxed text-muted-foreground">
            Sal and siali leaves are gathered and stitched by forest
            communities in eastern India, work that's been done for
            generations — we're buying into an existing craft, not asking
            for something new to be invented. It's a small thing from where
            we're standing in Perth, but it's a livelihood on the other end
            of it.
          </p>
        </Reveal>
      </section>

      {/* ---------- The single CTA ---------- */}
      <Reveal as="section" className="shell py-24 text-center md:py-32">
        <p className="display-3 mx-auto max-w-2xl font-display leading-snug">
          Eat it, bin it, forget about it.
        </p>
        <p className="lede mx-auto mt-7 max-w-lg text-muted-foreground">
          Except you don't have to feel bad about the bin part anymore.
        </p>
        <ButtonLink href="/order" variant="gold" size="lg" className="mt-10">
          Pre-order now
          <ArrowRight size={18} />
        </ButtonLink>
      </Reveal>
    </>
  );
}
