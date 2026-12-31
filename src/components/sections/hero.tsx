import { ArrowRight } from "@/components/icons";
import { PlateOrbit, type OrbitPlate } from "@/components/three-d/plate-orbit";
import { ButtonLink } from "@/components/ui/button";
import { dishesByCategory, getDish, PLATTER_PRICE } from "@/content/dishes";
import { pitches, site } from "@/lib/site";
import { formatPrice, numberWord } from "@/lib/utils";

/** Cut-outs of the dish photographs, with their real pixel sizes. */
const CUTOUTS = [
  { slug: "ragda-samosa", width: 1059, height: 717 },
  { slug: "papdi-chaat", width: 1002, height: 743 },
  { slug: "samosa-chaat", width: 1031, height: 668 },
];

/**
 * The food is the hero: three real plates on a ring the visitor can turn. The
 * copy column is flat background, so cream on green-black stays at 16.29:1.
 */
export function Hero() {
  const chaats = numberWord(dishesByCategory("chaats").length);
  const chaatCount = chaats.charAt(0).toUpperCase() + chaats.slice(1);
  const plates = CUTOUTS.flatMap(({ slug, ...size }): OrbitPlate[] => {
    const dish = getDish(slug);
    if (!dish) return [];
    return [
      {
        ...size,
        slug,
        name: dish.name,
        price: formatPrice(dish.price),
        src: `/plates/${slug}.webp`,
        alt: dish.images[0].alt,
      },
    ];
  });

  return (
    <section className="act-dark relative isolate overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(48% 60% at 76% 58%, color-mix(in srgb, var(--gold) 20%, transparent) 0%, transparent 72%), radial-gradient(45% 50% at 6% 0%, color-mix(in srgb, var(--herb) 13%, transparent) 0%, transparent 70%)",
        }}
      />

      <div className="shell grid items-center gap-12 pb-16 pt-14 md:pt-20 lg:min-h-[min(52rem,calc(100svh-5rem))] lg:grid-cols-[1.02fr_1fr] lg:gap-10 lg:py-12">
        <div>
          <p className="eyebrow text-gold">{site.slogan}</p>

          <h1 className="mt-6 text-[clamp(2.5rem,4.4vw,4.1rem)] leading-[1.05] tracking-[-0.03em]">
            <span className="sm:whitespace-nowrap">Indian street food,</span>
            <br />
            cooked like it
            <br />
            <span className="italic text-gold">still matters.</span>
          </h1>

          <p className="lede mt-7 max-w-[34rem] text-muted-foreground">
            Sev usal from Vadodara. Misal pav from Kolhapur. {chaatCount}{" "}
            chaats behind them, built the second you order. Every dish vegan or
            vegetarian, every Thursday at {pitches[0].name}.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <ButtonLink href="/order" variant="gold" size="lg">
              Pre-order the platter, {formatPrice(PLATTER_PRICE)}
              <ArrowRight size={18} />
            </ButtonLink>
            <ButtonLink href="/menu" variant="outline" size="lg">
              See the menu
            </ButtonLink>
          </div>
        </div>

        <PlateOrbit plates={plates} />
      </div>
    </section>
  );
}
