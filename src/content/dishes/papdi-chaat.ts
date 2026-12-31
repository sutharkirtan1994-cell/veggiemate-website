import type { Dish } from "@/lib/types";

export const papdiChaat: Dish = {
  slug: "papdi-chaat",
  name: "Papdi Chaat",
  nameNative: "पापड़ी चाट",
  tagline:
    "Crisp papdi under potato, chickpeas, cool yoghurt and sweet and sour chutneys.",
  origin: "Delhi",
  story:
    "Delhi's favourite cold chaat. Flat, crisp papdi are laid out and covered with potato and chickpeas, then cool sweetened yoghurt, tamarind and mint chutney, chaat masala and fine sev. Like dahi puri it is gentle on heat, and like dahi puri it is on a timer: the papdi stay crisp for a few minutes under the yoghurt, and that is when it is best.",
  flavourNotes: [
    "Cool yoghurt first",
    "Crisp papdi underneath",
    "Tamarind and mint behind it",
    "Chaat masala and sev at the finish",
  ],
  price: 1400,
  unit: "Plate",
  category: "chaats",
  diet: "vegetarian",
  veganOption: "Ask for coconut yoghurt. The rest of the dish is already vegan.",
  spiceLevel: 1,
  ingredients: [
    "Papdi (wheat flour, sunflower oil)",
    "Potato",
    "Chickpeas",
    "Moong sprouts",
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
    "Black salt",
    "Fine sev (gram flour, sunflower oil)",
  ],
  allergens: ["Gluten (papdi)", "Milk (yoghurt)"],
  images: [
    {
      src: "/dishes/papdi-chaat.webp",
      alt: "Crisp round papdi on an areca leaf plate under potato, chickpeas, sprouts, yoghurt, green and tamarind chutney, tomato, red onion, pomegranate and sev.",
    },
  ],
  inPlatter: false,
  order: 7,
};
