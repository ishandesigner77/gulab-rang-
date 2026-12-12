/** True when the visitor asked their device for less movement. */
export const prefersReducedMotion = (): boolean =>
  typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion:reduce)").matches;
