import type { Metadata } from "next";
import { Pin } from "@/components/icons";
import { Plate } from "@/components/media/plate";
import { VideoPlayer } from "@/components/media/video-player";
import {
  DishFacts,
  type ApproxNutrition,
  type DishIngredient,
} from "@/components/sections/dish-facts";
import { Eyebrow } from "@/components/ui/badges";
import { Reveal } from "@/components/motion/reveal";
import type { DishVideo } from "@/lib/types";

export const metadata: Metadata = {
  title: "What's cooking",
  description: "The story behind the dish.",
};

interface DishFilm {
  slug: string;
  name: string;
  origin: string;
  /** Once a real video is ready, add it here — the layout switches over on its own. */
  video?: DishVideo;
  /** Shown instead of the video while there isn't one yet. */
  image?: string;
  description: string[];
  nutrition100g: ApproxNutrition;
  ingredients: DishIngredient[];
}

/**
 * One entry per dish film. Add the next one here once its video, poster and
 * captions are in — the layout handles any number of entries unchanged.
 */
const FILMS: DishFilm[] = [
  {
    slug: "sev-usal",
    name: "Sev Usal",
    origin: "Gujarat, India",
    video: {
      src: "/video/sev-usal-introduction.mp4",
      poster: "/dishes/sev-usal.webp",
      captions: "/captions/sev-usal-introduction.vtt",
      label: "Sev Usal — introduction",
    },
    description: [
      "Born in the vibrant streets of Gujarat, in western India, Sev Usal is a much-loved Indian street food that brings together bold flavours, comforting textures and generations of tradition. Originating from the food-loving city of Vadodara, this iconic dish is more than just a meal — it is an experience.",
      "At its heart is a delicious, spicy and aromatic curry made from dried white peas, slowly cooked with a blend of authentic Indian spices. It is served hot with crunchy sev, fresh onions, coriander and a squeeze of lemon, creating the perfect balance of spice, crunch and freshness. Every spoonful brings a beautiful combination of flavours and textures.",
      "Traditionally enjoyed as a popular street-side breakfast or snack, Sev Usal has become a favourite for food lovers across Gujarat and beyond.",
      "At Veggie Mate, we celebrate this authentic Gujarati classic with fresh ingredients, carefully selected spices and a passion for bringing traditional vegetarian street food to your plate. We believe vegetarian food should never be boring — it should be full of flavour, goodness and satisfaction.",
      "One dish, countless flavours, and a little taste of Gujarat in every bite.",
    ],
    nutrition100g: {
      kcal: 180,
      protein: 6,
      carbs: 18,
      fat: 9,
      fibre: 4,
      vitaminA: "45mcg",
      vitaminB: "0.15mg",
    },
    ingredients: [
      { name: "Dried white peas", nutrient: "Plant protein, fibre" },
      { name: "Onion", nutrient: "Vitamin C" },
      { name: "Tomato", nutrient: "Vitamin A, C" },
      { name: "Jaggery", nutrient: "Trace iron" },
      { name: "Kashmiri chilli", nutrient: "Vitamin A" },
      { name: "Turmeric", nutrient: "Curcumin" },
      { name: "Cumin", nutrient: "Iron" },
      { name: "Coriander seed", nutrient: "Antioxidants" },
      { name: "Garlic", nutrient: "Allicin compounds" },
      { name: "Ginger", nutrient: "Digestive aid" },
      { name: "Sev (gram flour)", nutrient: "Plant protein" },
      { name: "Fresh coriander", nutrient: "Vitamin A, K" },
      { name: "Lemon", nutrient: "Vitamin C" },
      { name: "Sunflower oil", nutrient: "Vitamin E" },
    ],
  },
  {
    slug: "ragda-pattice",
    name: "Ragda Pattice",
    origin: "Maharashtra, India",
    video: {
      src: "/video/ragda-pattice-introduction.mp4",
      poster: "/dishes/ragda-pattice.jpg",
      captions: "/captions/ragda-pattice-introduction.vtt",
      label: "Ragda Pattice — introduction",
    },
    description: [
      "Ragda Pattice comes from Mumbai, in the state of Maharashtra, on India's western coast. It grew up as part of Mumbai's street-food culture through the twentieth century, and while nobody can say for certain who first put ragda and pattice on the same plate, it has gone on to become one of India's best-loved vegetarian snacks.",
      "At its base is ragda — white peas simmered in Indian spices for plant-based protein, fibre and iron — paired with pattice, golden potato patties that bring carbohydrates and energy to the plate. Finished with fresh onions, coriander, mint chutney, sweet tamarind chutney and a scattering of crunchy sev, the whole dish brings together protein, fibre, vitamins and energy in one bowl.",
      "Ragda Pattice is loved for its perfect balance of spicy, sweet, tangy and crunchy flavours. It is affordable, filling and satisfying — the combination of hot ragda, crispy potato patties and fresh chutneys makes it a favourite street food for people of all ages.",
      "More than just a snack, Ragda Pattice represents the rich tradition of Indian vegetarian street food.",
    ],
    nutrition100g: {
      kcal: 165,
      protein: 5,
      carbs: 22,
      fat: 6,
      fibre: 3.5,
      vitaminA: "35mcg",
      vitaminB: "0.14mg",
    },
    ingredients: [
      { name: "Potato", nutrient: "Carbohydrate energy" },
      { name: "Dried white peas", nutrient: "Plant protein, fibre" },
      { name: "Onion", nutrient: "Vitamin C" },
      { name: "Green chilli", nutrient: "Vitamin A, C" },
      { name: "Ginger", nutrient: "Digestive aid" },
      { name: "Turmeric", nutrient: "Curcumin" },
      { name: "Tamarind", nutrient: "Vitamin C, antioxidants" },
      { name: "Jaggery", nutrient: "Trace iron" },
      { name: "Fresh mint", nutrient: "Vitamin A" },
      { name: "Fresh coriander", nutrient: "Vitamin A, K" },
      { name: "Sev (gram flour)", nutrient: "Plant protein" },
      { name: "Sunflower oil", nutrient: "Vitamin E" },
    ],
  },
  {
    slug: "jhal-muri",
    name: "Jhal Muri",
    origin: "West Bengal, India",
    video: {
      src: "/video/jhal-muri-introduction.mp4",
      poster: "/dishes/jhal-muri.jpg",
      captions: "/captions/jhal-muri-introduction.vtt",
      label: "Jhal Muri — introduction",
    },
    description: [
      "Jhal Muri is one of Bengal's most iconic street foods — crunchy, spicy, tangy and refreshing all at once. It traces back to Kolkata, in West Bengal, growing out of Bengal's long street-food tradition, and found its moment during the Second World War, when migrant workers from Bihar helped carry it onto the streets of Kolkata.",
      "The secret is in its ingredients: crispy puffed rice, roasted peanuts, fresh onion, tomato, cucumber, boiled potato, green chilli, coriander, a squeeze of lemon and a few drops of mustard oil, tossed together with traditional spices and a crunchy savoury mix.",
      "It holds its own nutritionally too — puffed rice for carbohydrate energy, peanuts for plant protein and healthy fats, fresh vegetables for fibre, vitamins and minerals.",
      "People love it because it is affordable, made fresh on the spot, light, and packed with flavour — every handful bringing crunch, freshness, spice and a sharp tangy kick.",
      "Jhal Muri is more than a snack. It is the taste of Kolkata's streets, in every crunchy handful.",
    ],
    nutrition100g: {
      kcal: 150,
      protein: 4,
      carbs: 24,
      fat: 5,
      fibre: 2.5,
      vitaminA: "50mcg",
      vitaminB: "0.18mg",
    },
    ingredients: [
      { name: "Puffed rice", nutrient: "Carbohydrate energy" },
      { name: "Roasted peanuts", nutrient: "Plant protein, healthy fats" },
      { name: "Onion", nutrient: "Vitamin C" },
      { name: "Tomato", nutrient: "Vitamin A, C" },
      { name: "Cucumber", nutrient: "Vitamin K, hydration" },
      { name: "Boiled potato", nutrient: "Carbohydrate energy" },
      { name: "Green chilli", nutrient: "Vitamin A, C" },
      { name: "Coriander", nutrient: "Vitamin A, K" },
      { name: "Lemon juice", nutrient: "Vitamin C" },
      { name: "Mustard oil", nutrient: "Healthy fats" },
    ],
  },
  {
    slug: "dosa-idli",
    name: "Dosa and Idli",
    origin: "South India",
    video: {
      src: "/video/dosa-idli-introduction.mp4",
      poster: "/dishes/dosa-idli.jpg",
      captions: "/captions/dosa-idli-introduction.vtt",
      label: "Dosa and Idli — introduction",
    },
    description: [
      "Dosa and Idli represent ancient South Indian culinary traditions rooted in centuries of history, with early forms documented in Sangam literature and medieval treatises such as the twelfth-century Sanskrit encyclopedia Manasollasa. Both staples are prepared from a blended batter of soaked rice and black gram (urad dal), which undergoes natural overnight micro-floral fermentation. This fermentation leavens the batter with carbon dioxide gas, increases B-complex vitamin levels, and enhances the bioavailability of essential micronutrients and plant proteins. In Ayurvedic gastrodynamics, the resulting sour taste (Amla Rasa) and warming potency (Ushna Virya) help pacify Vata Dosha by promoting smooth digestive movement (Vatanulomana).",
      "Thermal processing (Samskara) further defines their distinct culinary identities and metabolic effects. Steam-cooking Idli aligns with the Ayurvedic therapeutic modality of Svedana, using atmospheric vapour without added cooking fats to produce a light (Laghu), easily digestible cake suited to the body's digestive fire (Jatharagni). Griddle-roasting Dosa with oil or ghee on a hot tawa, by contrast, stimulates appetite (Deepana) and palatability (Rochana), creating a golden, aromatic crispness.",
      "When these fermented staples are paired with vegetable-rich sambhar, the combination of grains and legumes forms a complete protein profile alongside complex carbohydrates and dietary fibre.",
    ],
    nutrition100g: {
      kcal: 140,
      protein: 4,
      carbs: 26,
      fat: 3,
      fibre: 1.5,
      vitaminA: "8mcg",
      vitaminB: "0.22mg",
    },
    ingredients: [
      { name: "Rice", nutrient: "Carbohydrate energy" },
      { name: "Black gram (urad dal)", nutrient: "Plant protein" },
      { name: "Fenugreek seeds", nutrient: "Fibre, minerals" },
      { name: "Toor dal (in sambhar)", nutrient: "Plant protein, fibre" },
      { name: "Mixed vegetables (in sambhar)", nutrient: "Vitamins, fibre" },
      { name: "Coconut (in chutney)", nutrient: "Healthy fats" },
    ],
  },
];

export default function IntroductionPage() {
  return (
    <section className="shell py-24 md:py-32">
      <Eyebrow>What&apos;s cooking</Eyebrow>
      <h1 className="display-2 mt-5 max-w-2xl">What&apos;s cooking?</h1>
      <p className="lede mt-5 max-w-xl text-muted-foreground">
        The story behind the dish.
      </p>

      <div className="mt-16 space-y-24 md:space-y-32">
        {FILMS.map((film) => (
          <Reveal
            key={film.slug}
            className="grid items-start gap-14 lg:grid-cols-2 lg:gap-20"
          >
            <div>
              {film.video ? (
                <VideoPlayer video={film.video} />
              ) : (
                <Plate
                  image={{ src: film.image ?? "", alt: `${film.name}, ready to eat.` }}
                  label={film.name}
                  ratio="cinema"
                  sizes="(min-width: 1024px) 45vw, 100vw"
                />
              )}
              <div className="mt-10">
                <DishFacts
                  nutrition={film.nutrition100g}
                  ingredients={film.ingredients}
                />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2 text-gold">
                <Pin size={18} />
                <span className="eyebrow">{film.origin}</span>
              </div>
              <h2 className="display-2 mt-4">{film.name}</h2>
              {film.description.map((paragraph, i) => (
                <p
                  key={i}
                  className="prose-measure mt-5 text-lg leading-relaxed text-muted-foreground"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
