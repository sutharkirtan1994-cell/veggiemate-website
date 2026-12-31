import type { Dish } from "@/lib/types";

export const ragdaSamosa: Dish = {
  slug: "ragda-samosa",
  name: "Ragda Samosa",
  nameNative: "रगडा समोसा",
  tagline:
    "A samosa broken into hot white-pea ragda, with yoghurt, chutneys, raw onion and sev.",
  origin: "Mumbai",
  story:
    "Think of ragda pattice with a samosa where the potato cakes would be. The same thin white-pea ragda goes over the top and soaks into the pastry while the edges stay crisp. Yoghurt, tamarind and mint chutney, raw onion, coriander and sev finish it. Like the pattice, it is best in the first few minutes, while there is still a crunch left to find.",
  flavourNotes: [
    "Crisp samosa edge",
    "Hot ragda soaking into the pastry",
    "Sweet tamarind, sharp mint",
    "Onion and sev at the finish",
  ],
  price: 1400,
  unit: "Plate",
  category: "chaats",
  diet: "vegetarian",
  veganOption: "Ask for coconut yoghurt. The rest of the dish is already vegan.",
  spiceLevel: 2,
  ingredients: [
    "Samosa (wheat flour, potato, green peas, spices, sunflower oil)",
    "Dried white peas",
    "Onion",
    "Green chilli",
    "Ginger",
    "Turmeric",
    "Yoghurt",
    "Tamarind",
    "Jaggery",
    "Fresh mint",
    "Fresh coriander",
    "Red onion",
    "Pomegranate",
    "Chaat masala",
    "Sev (gram flour, sunflower oil)",
  ],
  allergens: ["Gluten (samosa pastry)", "Milk (yoghurt)"],
  images: [
    {
      src: "/dishes/ragda-samosa.webp",
      alt: "A samosa broken open in hot pea ragda on an areca leaf plate, topped with green and tamarind chutney, sev, pomegranate, red onion and coriander.",
    },
  ],
  inPlatter: false,
  order: 6,
};
