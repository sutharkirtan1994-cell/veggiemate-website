export interface DishIngredient {
  name: string;
  nutrient: string;
}

export function DishFacts({ ingredients }: { ingredients: DishIngredient[] }) {
  return (
    <div>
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
  );
}
