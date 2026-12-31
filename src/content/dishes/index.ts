import type { Dish, DishCategory } from "@/lib/types";
import { sevUsal } from "./sev-usal";
import { misalPav } from "./misal-pav";
import { rajKachori } from "./raj-kachori";
import { jhaalMuri } from "./jhaal-muri";
import { dahiPuri } from "./dahi-puri";
import { ragdaPattice } from "./ragda-pattice";
import { samosaChaat } from "./samosa-chaat";
import { ragdaSamosa } from "./ragda-samosa";
import { papdiChaat } from "./papdi-chaat";

/**
 * The whole menu. Add a dish by creating its file and appending it here, but
 * check with the business before growing this list; it has already been
 * resized more than once.
 */
export const dishes: Dish[] = [
  sevUsal,
  misalPav,
  rajKachori,
  jhaalMuri,
  dahiPuri,
  ragdaPattice,
  samosaChaat,
  ragdaSamosa,
  papdiChaat,
];

export interface OrderChoice {
  slug: string;
  name: string;
  price: number;
  unit?: string;
}

/** Every dish and every variant, as the pre-order form offers them. */
export function orderChoices(): OrderChoice[] {
  return dishes.flatMap((d) => [
    { slug: d.slug, name: d.name, price: d.price, unit: d.unit },
    ...(d.variants ?? []).map((v) => ({
      slug: `${d.slug}--${v.id}`,
      name: v.name,
      price: v.price,
      unit: d.unit,
    })),
  ]);
}

export const CATEGORY_ORDER: DishCategory[] = ["mains", "chaats"];

export function getDish(slug: string): Dish | undefined {
  return dishes.find((d) => d.slug === slug);
}

export function dishesByCategory(category: DishCategory): Dish[] {
  return dishes
    .filter((d) => d.category === category)
    .sort((a, b) => a.order - b.order);
}

export function platterDishes(): Dish[] {
  return dishes.filter((d) => d.inPlatter);
}

/** Priced honestly against the sum of its full-size parts. */
export function platterValue(): number {
  return platterDishes().reduce((sum, d) => sum + d.price, 0);
}

/**
 * AUD cents. Full-price sum of the six platter dishes is $70.00. This was a
 * round placeholder for "tasting portions of the board, serves two." Confirm
 * before launch; it was not given a price explicitly.
 */
export const PLATTER_PRICE = 4800;
