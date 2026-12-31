import type { Dish } from "@/lib/types";

export const samosaChaat: Dish = {
  slug: "samosa-chaat",
  name: "Samosa Chaat",
  nameNative: "समोसा चाट",
  tagline:
    "Samosas cracked open under cool yoghurt, both chutneys, pomegranate and sev.",
  origin: "North India",
  story:
    "The samosas are broken open on the plate, not served whole, so the spiced potato inside meets everything on top. Cool yoghurt, sweet tamarind and sharp mint chutney go over first, then tomato, raw onion, pomegranate, coriander and a heap of sev. Hot pastry, cold yoghurt and crunch in every spoonful. Eat it before the sev softens.",
  flavourNotes: [
    "Crisp pastry giving way to spiced potato",
    "Cool yoghurt over the top",
    "Sweet tamarind, sharp mint",
    "Pomegranate and sev at the finish",
  ],
  price: 1400,
  unit: "Plate",
  category: "chaats",
  diet: "vegetarian",
  veganOption: "Ask for coconut yoghurt. The rest of the dish is already vegan.",
  spiceLevel: 2,
  ingredients: [
    "Samosa (wheat flour, potato, green peas, spices, sunflower oil)",
    "Sweetened yoghurt",
    "Tamarind",
    "Jaggery",
    "Fresh mint",
    "Fresh coriander",
    "Green chilli",
    "Tomato",
    "Red onion",
    "Pomegranate",
    "Chaat masala",
    "Sev (gram flour, sunflower oil)",
  ],
  allergens: ["Gluten (samosa pastry)", "Milk (yoghurt)"],
  images: [
    {
      src: "/dishes/samosa-chaat.webp",
      alt: "Two samosas broken open on an areca leaf plate, covered with yoghurt, green and tamarind chutney, tomato, red onion, pomegranate, coriander and sev.",
    },
  ],
  inPlatter: false,
  order: 5,
};
