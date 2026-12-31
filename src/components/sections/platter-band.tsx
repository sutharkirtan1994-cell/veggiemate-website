import { ArrowRight } from "@/components/icons";
import { ButtonLink } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/badges";
import { Reveal } from "@/components/motion/reveal";
import { PlatterBoard } from "@/components/three-d/platter-board";
import { PLATTER_PRICE, platterDishes, platterValue } from "@/content/dishes";
import { formatPrice, numberWord } from "@/lib/utils";

/**
 * The conversion unit. Every other section on the site exists to make someone
 * want this, so it gets the strongest treatment available: full dark act, gold
 * CTA, and the only place the platter price appears.
 *
 * The board is built from the dish photographs in CSS 3D, not presented as a
 * photo of the platter itself, which has not been shot.
 *
 * The dish count is derived from `inPlatter`, never typed into the copy — this
 * menu has been resized more than once already.
 */
export function PlatterBand() {
  // The copy promises gentlest first, so the order is the spice level.
  const dishes = [...platterDishes()].sort((a, b) => a.spiceLevel - b.spiceLevel);
  const count = numberWord(dishes.length);

  return (
    <section className="act-dark overflow-hidden" aria-labelledby="platter-heading">
      <div className="shell py-24 md:py-32">
        <Reveal className="grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-20">
          {/* --- The pitch --- */}
          <div>
            <Eyebrow>The reason we exist</Eyebrow>
            <h2 id="platter-heading" className="display-2 mt-5">
              The Veggie Mate Platter
            </h2>
            <p className="lede prose-measure mt-7 text-muted-foreground">
              Tasting portions of {count} dishes on one board, built to be
              eaten in order — gentlest first, fiercest last.
            </p>

            <div className="mt-12 flex flex-wrap items-end gap-x-8 gap-y-3">
              <p className="font-display text-6xl tabular-nums">
                {formatPrice(PLATTER_PRICE)}
              </p>
              <p className="pb-2 text-sm text-muted-foreground">
                Serves two comfortably. Ordered separately at full size,{" "}
                {formatPrice(platterValue())}.
              </p>
            </div>

            <ButtonLink href="/order" variant="gold" size="lg" className="mt-10">
              Pre-order the platter
              <ArrowRight size={18} />
            </ButtonLink>
          </div>

          {/* --- What is actually on the board --- */}
          <PlatterBoard
            dishes={dishes.map((d) => ({
              slug: d.slug,
              name: d.name,
              note: d.tagline.split(",")[0],
              src: d.images[0].src,
            }))}
          />
        </Reveal>
      </div>
    </section>
  );
}
