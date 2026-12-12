export type Light = "sun" | "bright" | "low";
export type Water = "often" | "dry" | "rare";
export type Category = "Flowering" | "Foliage" | "Money plants" | "Pots & care";
export type Filter = "All" | Category | "Easy care" | "Gifting";

export interface Product {
  id: string;
  name: string;
  price: number;
  cat: Category;
  light: Light | 0;
  water: Water | 0;
  /** true = pet safe, false = not safe, null = not a plant */
  pet: boolean | null;
  line: string;
  tags: string;
  /** true when the picture is an illustration, not the real plant */
  sample: boolean;
}

export const LIGHT_LABEL: Record<Light, string> = {
  sun: "Full sun, 5–6 hours",
  bright: "Bright indirect light",
  low: "Low to medium light",
};

export const WATER_LABEL: Record<Water, string> = {
  often: "Keep soil lightly moist",
  dry: "When the top soil is dry",
  rare: "Every 10–14 days",
};

type Row = [string, string, number, Category, Light | 0, Water | 0, 0 | 1 | null, string, string, 0 | 1];

const ROWS: Row[] = [
  ["redhib", "Red Hibiscus", 199, "Flowering", "sun", "often", 1, "Big red blooms for a sunny balcony", "", 0],
  ["yellowhib", "Yellow Hibiscus", 229, "Flowering", "sun", "often", 1, "Butter-yellow flowers, maroon heart", "", 0],
  ["scarlet", "Scarlet Star Hibiscus", 249, "Flowering", "sun", "often", 1, "Star-shaped red flowers, fine leaves", "", 0],
  ["rose", "Gulab (Rose)", 249, "Flowering", "sun", "often", 1, "The classic red rose in a pot", "Gifting", 1],
  ["pinksyn", "Pink Syngonium", 199, "Foliage", "bright", "dry", 0, "Blush arrow-shaped leaves", "Gifting Easy care", 0],
  ["whitesyn", "White Syngonium", 179, "Foliage", "bright", "dry", 0, "Pale leaves with green speckles", "Gifting Easy care", 0],
  ["wend", "Syngonium Wendlandii", 249, "Foliage", "bright", "dry", 0, "Velvet green with a silver stripe", "", 0],
  ["alocasia", "Alocasia Silver Dragon", 449, "Foliage", "bright", "dry", 0, "Thick, sculpted silver-green leaves", "Gifting", 0],
  ["philo", "Silver Philodendron", 229, "Foliage", "bright", "dry", 0, "Silver-marked heart leaves", "Easy care", 0],
  ["calathea", "Calathea Silver", 299, "Foliage", "low", "often", 1, "Silver centres, dark green edges", "", 0],
  ["croton", "Oakleaf Croton", 279, "Foliage", "sun", "dry", 0, "Loud yellow and green colour", "", 0],
  ["money", "Golden Money Plant", 149, "Money plants", "low", "dry", 0, "The reliable first plant", "Gifting Easy care", 0],
  ["neon", "Neon Money Plant", 179, "Money plants", "bright", "dry", 0, "Lime-yellow leaves that light a corner", "Easy care", 0],
  ["njoy", "N'Joy Money Plant", 199, "Money plants", "bright", "dry", 0, "Crisp white and green patches", "Gifting Easy care", 0],
  ["mix", "Two-tone Money Plant", 219, "Money plants", "bright", "dry", 0, "Golden and neon leaves in one pot", "Easy care", 0],
  ["snake", "Snake Plant", 299, "Foliage", "low", "rare", 0, "Upright leaves, very forgiving", "Easy care", 1],
  ["zz", "ZZ Plant", 399, "Foliage", "low", "rare", 0, "Glossy leaves for dim rooms", "Easy care", 1],
  ["jade", "Jade Plant", 249, "Foliage", "bright", "rare", 0, "A small lucky succulent", "Gifting Easy care", 1],
  ["peace", "Peace Lily", 329, "Flowering", "low", "often", 0, "White blooms, happy indoors", "Gifting", 1],
  ["areca", "Areca Palm", 699, "Foliage", "bright", "often", 1, "A tall palm for the living room", "", 1],
  ["tulsi", "Tulsi", 99, "Flowering", "sun", "often", null, "Holy basil for the courtyard", "", 1],
  ["pots", "Terracotta Pots, set of 3", 349, "Pots & care", 0, 0, null, "With matching saucers", "", 1],
  ["soil", "Potting Mix, 5 kg", 199, "Pots & care", 0, 0, null, "Soil and cocopeat, ready to use", "", 1],
  ["compost", "Vermicompost, 2 kg", 129, "Pots & care", 0, 0, null, "Monthly food for your pots", "", 1],
  ["tools", "Garden Tool Set", 399, "Pots & care", 0, 0, null, "Trowel, fork and pruner", "", 1],
];

export const PRODUCTS: Product[] = ROWS.map(([id, name, price, cat, light, water, pet, line, tags, sample]) => ({
  id,
  name,
  price,
  cat,
  light,
  water,
  pet: pet === null ? null : pet === 1,
  line,
  tags,
  sample: sample === 1,
}));

export const productById = (id: string): Product | undefined => PRODUCTS.find((p) => p.id === id);

export const FILTERS: Filter[] = ["All", "Flowering", "Foliage", "Money plants", "Easy care", "Gifting", "Pots & care"];

export const CATEGORY_TILES: [string, Filter][] = [
  ["rose", "Flowering"],
  ["alocasia", "Foliage"],
  ["money", "Money plants"],
  ["snake", "Easy care"],
  ["gift", "Gifting"],
  ["pots", "Pots & care"],
];

export const GIFT_PLANTS = ["pinksyn", "whitesyn", "money", "njoy", "alocasia", "rose", "jade", "peace"];

export const OCCASIONS = ["Birthday", "Housewarming", "Wedding", "Festival", "Thank you"] as const;
export type Occasion = (typeof OCCASIONS)[number];

export const OCCASION_MESSAGE: Record<Occasion, string> = {
  Birthday: "Happy birthday. Grow, glow, and bloom this year.",
  Housewarming: "May your new home stay green and full of luck.",
  Wedding: "Here's to a love that keeps growing.",
  Festival: "Wishing your home colour, light and new leaves.",
  "Thank you": "Thank you. You helped something good grow.",
};

export const BULK_TYPES = ["Wedding return gifts", "Corporate gifting", "Event decor", "Garden or landscaping"] as const;
export type BulkType = (typeof BULK_TYPES)[number];

export const NURSERY_PHOTOS: [string, string][] = [
  ["redhib", "Red hibiscus"],
  ["philo", "Silver philodendron"],
  ["croton", "Croton"],
  ["calathea", "Calathea"],
  ["yellowhib", "Yellow hibiscus"],
  ["scarlet", "Scarlet star hibiscus"],
  ["wend", "Wendlandii"],
  ["neon", "Neon money plant"],
];

export interface RangColor {
  hindi: string;
  name: string;
  productId: string;
  image: string;
  bg: string;
  dot: string;
  line: string;
}

export const RANG: RangColor[] = [
  { hindi: "लाल", name: "Laal", productId: "redhib", image: "r_redhib", bg: "#7d0d15", dot: "#e8303c", line: "Red hibiscus. Big blooms for a sunny balcony." },
  { hindi: "गुलाबी", name: "Gulabi", productId: "pinksyn", image: "s_pinksyn", bg: "#9c3f5f", dot: "#f09ab0", line: "Pink syngonium. Soft blush leaves for bright shade." },
  { hindi: "पीला", name: "Peela", productId: "neon", image: "s_neon", bg: "#7d5f00", dot: "#f4dd2c", line: "Neon money plant. Lights up a dull corner." },
  { hindi: "सफ़ेद", name: "Safed", productId: "njoy", image: "s_njoy", bg: "#456350", dot: "#ffffff", line: "N'Joy money plant. Crisp white on green." },
  { hindi: "चांदी", name: "Chandi", productId: "whitesyn", image: "s_whitesyn", bg: "#2f5560", dot: "#b9dcd6", line: "White syngonium. Pale, silvery and calm." },
];

export const MARQUEE_NAMES = ["Hibiscus", "Money plant", "Syngonium", "Alocasia", "Gulab", "Calathea", "Croton", "Tulsi"];

export interface HeroSlide {
  id: string;
  image: string;
  tone: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  { id: "rose", image: "centre", tone: "#f3e3c8" },
  { id: "pinksyn", image: "s_pinksyn", tone: "#f6dede" },
  { id: "peace", image: "s_peace", tone: "#dcebd5" },
  { id: "neon", image: "s_neon", tone: "#e4e9c4" },
  { id: "snake", image: "s_snake", tone: "#d9e9ee" },
];

export const CARE_TIPS: [string, string][] = [
  ["Water by touch", "Push a finger 2 cm into the soil. For foliage plants, water when that layer is dry. Flowering plants like it slightly moist. Never leave the pot standing in water."],
  ["Match the light", "Hibiscus and rose need 5 to 6 hours of direct sun. Pothos, syngonium and philodendron do best in bright shade. Calathea burns in direct sun."],
  ["Feed in the growing months", "A handful of vermicompost once a month from February to October is enough for most pots."],
  ["Settle it in first", "Give a new plant a week in its spot before repotting. A yellow leaf or two after moving is normal."],
];
