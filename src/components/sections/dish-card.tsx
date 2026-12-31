import Link from "next/link";
import { Check } from "@/components/icons";
import { Plate } from "@/components/media/plate";
import { DietBadge, SpiceBadge } from "@/components/ui/badges";
import type { Dish } from "@/lib/types";
import { Tilt } from "@/components/three-d/tilt";
import { cn, formatPrice } from "@/lib/utils";

/**
 * The whole card is a single <Link>, so its accessible name is the dish name
 * rather than "read more" — and there are no nested interactive elements to
 * break keyboard traversal. Hover changes shadow and colour only, never
 * layout bounds, so cards can't nudge their neighbours in the grid.
 */
export function DishCard({
  dish,
  row = false,
  plateClassName,
}: {
  dish: Dish;
  /** On a phone, lay the card out as a row so a long menu stays short. */
  row?: boolean;
  plateClassName?: string;
}) {
  // "Butter Sev Usal" -> "Butter"
  const variantLabels = (dish.variants ?? []).map((v) =>
    v.name.replace(dish.name, "").trim(),
  );

  return (
    <Link
      href={`/menu/${dish.slug}`}
      className={cn(
        "group flex h-full rounded-sm outline-offset-4",
        row ? "gap-5 sm:flex-col sm:gap-0" : "flex-col",
      )}
    >
      <Tilt className={row ? "w-28 shrink-0 sm:w-full" : undefined}>
        <Plate
          image={dish.images[0]}
          label={dish.name}
          ratio="portrait"
          className={cn(
            "shadow-[var(--shadow-sm)] transition-shadow duration-[420ms] group-hover:shadow-[var(--shadow-lg)]",
            plateClassName,
          )}
        />
      </Tilt>

      <div className={cn("flex min-w-0 flex-1 flex-col", row ? "sm:pt-6" : "pt-6")}>
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="font-display text-2xl leading-tight transition-colors duration-200 group-hover:text-gold">
            {dish.name}
          </h3>
          <span className="flex shrink-0 flex-col items-end">
            <span className="font-display text-xl tabular-nums text-muted-foreground">
              {formatPrice(dish.price)}
            </span>
            {dish.unit && (
              <span className="text-xs text-muted-foreground">{dish.unit}</span>
            )}
          </span>
        </div>

        {dish.nameNative && (
          <p className="mt-1 text-sm text-muted-foreground">
            {dish.nameNative}
          </p>
        )}

        <p className="mt-3 flex-1 text-muted-foreground">{dish.tagline}</p>

        {dish.unlimited && (
          <p className="mt-4 flex items-center gap-2 text-[0.9375rem] font-medium text-gold">
            <Check size={16} className="shrink-0" />
            {dish.unlimited}
          </p>
        )}
        {variantLabels.length > 0 && (
          <p className="mt-1 text-sm text-muted-foreground">
            {variantLabels.join(" and ")} versions too
          </p>
        )}

        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
          <DietBadge diet={dish.diet} />
          <SpiceBadge level={dish.spiceLevel} />
        </div>
      </div>
    </Link>
  );
}
