import type { CSSProperties } from "react";
import { PRODUCTS } from "../data/products";

/** Plants that have a clean cut-out photo. Each gets a soft colour tone behind it. */
export const STUDIO_IDS = [
  "neon", "pinksyn", "whitesyn", "wend", "alocasia", "njoy", "mix", "rose", "snake",
  "zz", "jade", "peace", "areca", "tulsi", "pots", "soil", "compost", "tools",
];

/** Plants shown as a close crop of the real nursery photo. */
export const CROP_IDS = ["redhib", "yellowhib", "scarlet", "calathea", "philo", "croton", "money"];

const TONES = ["#f6dede", "#fbeec2", "#dcebd5", "#d9e9ee", "#f3e6d2"];

/** File name (without extension) of the picture to use for a product id. */
export function pictureName(id: string): string {
  if (STUDIO_IDS.includes(id)) return `s_${id}`;
  if (CROP_IDS.includes(id)) return `k_${id}`;
  return id;
}

/** URL of any image in public/images. */
export const img = (name: string): string => `${import.meta.env.BASE_URL}images/${name}.webp`;

/** URL of the picture for a product id. */
export const productImg = (id: string): string => img(pictureName(id));

/** Soft background colour for a cut-out picture, or undefined for plain photos. */
export function toneFor(name: string): string | undefined {
  if (!name.startsWith("s_")) return undefined;
  const i = STUDIO_IDS.indexOf(name.slice(2));
  return i < 0 ? undefined : TONES[i % TONES.length];
}

/** Sets --tone on a parent (card, button) so its own background can use the same colour. */
export function toneStyle(name: string): CSSProperties | undefined {
  const tone = toneFor(name);
  return tone ? ({ "--tone": tone } as CSSProperties) : undefined;
}

// Fail loudly in development if a product has no picture entry.
if (import.meta.env.DEV) {
  PRODUCTS.forEach((p) => {
    if (!STUDIO_IDS.includes(p.id) && !CROP_IDS.includes(p.id)) console.warn("No studio or crop picture for", p.id);
  });
}
