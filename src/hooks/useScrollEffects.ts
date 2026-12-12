import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "./useReducedMotion";

/** Gentle reveals as sections scroll in, and a red brush stroke that draws under each heading. */
export function useScrollEffects(): void {
  useEffect(() => {
    const headings = [...document.querySelectorAll("section h2, .rh h2")];
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("inked");
            io.unobserve(e.target);
          }
        }),
      { threshold: 1 },
    );
    headings.forEach((h) => io.observe(h));

    if (prefersReducedMotion()) return () => io.disconnect();

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const up = (sel: string, vars: gsap.TweenVars = {}) =>
        document.querySelectorAll(sel).forEach((el, i) =>
          gsap.from(el, {
            y: 50,
            opacity: 0,
            duration: 0.6,
            delay: (i % 4) * 0.07,
            ease: "power2.out",
            scrollTrigger: { trigger: el, start: "top 94%", once: true },
            clearProps: "transform,opacity",
            ...vars,
          }),
        );
      up("section h2");
      up(".steps li");
      up(".cats button", { scale: 0.5, ease: "back.out(1.7)" });
      up("#grid .card");
      up(".occ a");
      up("#strip figure");
    });
    return () => {
      io.disconnect();
      ctx.revert();
    };
  }, []);
}
