/**
 * Approximate, generic per-100g facts for the "What's cooking" films — not
 * the audited per-serving data on the real menu pages (see NutritionPanel),
 * which is why this is its own component rather than another prop on that
 * one. No sodium row here: this page is about flavour and origin, not a
 * clinical label.
 */

const MACROS = [
  { key: "protein", label: "Protein" },
  { key: "carbs", label: "Carbohydrate" },
  { key: "fat", label: "Fat" },
  { key: "fibre", label: "Fibre" },
] as const;

export interface ApproxNutrition {
  kcal: number;
  protein: number;
  carbs: number;
  fat: number;
  fibre: number;
  vitaminA: string;
  vitaminB: string;
}

export interface DishIngredient {
  name: string;
  nutrient: string;
}

export function DishFacts({
  nutrition,
  ingredients,
}: {
  nutrition: ApproxNutrition;
  ingredients: DishIngredient[];
}) {
  const max = Math.max(...MACROS.map((m) => nutrition[m.key]));

  return (
    <div>
      <table className="w-full border-collapse text-left">
        <caption className="sr-only">
          Approximate nutrition per 100g, with macronutrients in grams
        </caption>
        <thead>
          <tr className="border-b border-[var(--border)]">
            <th scope="col" className="eyebrow py-2 text-muted-foreground">
              Approximate — per 100g
            </th>
            <th
              scope="col"
              className="eyebrow py-2 text-right text-muted-foreground"
            >
              Amount
            </th>
          </tr>
        </thead>
        <tbody>
          <tr className="border-b border-[var(--border)]">
            <th scope="row" className="py-2.5 font-sans font-normal">
              Energy
            </th>
            <td className="py-2.5 text-right font-display text-2xl tabular-nums">
              {nutrition.kcal}
              <span className="ml-1 font-sans text-sm text-muted-foreground">
                kcal
              </span>
            </td>
          </tr>

          {MACROS.map((m) => {
            const value = nutrition[m.key];
            const pct = max > 0 ? Math.round((value / max) * 100) : 0;
            return (
              <tr key={m.key} className="border-b border-[var(--border)]">
                <th
                  scope="row"
                  className="w-[45%] py-2.5 font-sans font-normal align-middle"
                >
                  {m.label}
                </th>
                <td className="py-2.5 align-middle">
                  <div className="flex items-center justify-end gap-4">
                    <span
                      aria-hidden="true"
                      className="hidden h-2 flex-1 overflow-hidden rounded-full bg-[var(--muted)] sm:block"
                    >
                      <span
                        className="block h-full rounded-full bg-gold"
                        style={{ width: `${pct}%` }}
                      />
                    </span>
                    <span className="shrink-0 font-display text-xl tabular-nums">
                      {value}
                      <span className="ml-0.5 font-sans text-sm text-muted-foreground">
                        g
                      </span>
                    </span>
                  </div>
                </td>
              </tr>
            );
          })}

          <tr className="border-b border-[var(--border)]">
            <th scope="row" className="py-2.5 font-sans font-normal">
              Vitamin A
            </th>
            <td className="py-2.5 text-right font-display text-xl tabular-nums">
              {nutrition.vitaminA}
            </td>
          </tr>
          <tr>
            <th scope="row" className="py-2.5 font-sans font-normal">
              Vitamin B-complex
            </th>
            <td className="py-2.5 text-right font-display text-xl tabular-nums">
              {nutrition.vitaminB}
            </td>
          </tr>
        </tbody>
      </table>

      <p className="mt-4 text-sm text-muted-foreground prose-measure">
        These figures are never exact — they shift with the amount of each
        ingredient used on the day. What is shown here is a general average
        drawn from wider food composition data, not a laboratory test of our
        own kitchen.
      </p>

      <div className="mt-7">
        <p className="eyebrow text-muted-foreground">Key ingredients</p>
        <ul className="mt-3 grid gap-x-8 gap-y-0 sm:grid-cols-2">
          {ingredients.map((ing) => (
            <li
              key={ing.name}
              className="flex items-baseline justify-between gap-3 border-b border-[var(--border)] py-1.5 text-sm"
            >
              <span>{ing.name}</span>
              <span className="text-right text-muted-foreground">
                {ing.nutrient}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
