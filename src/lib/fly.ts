import gsap from "gsap";
import { productImg } from "./assets";
import { prefersReducedMotion } from "../hooks/useReducedMotion";

/** A small picture of the plant flies from the pressed button into the cart icon. */
export function flyToCart(productId: string): void {
  if (prefersReducedMotion()) return;
  const active = document.activeElement as HTMLElement | null;
  const from = active && active !== document.body ? active.getBoundingClientRect() : null;
  if (!from || !from.width) return;

  const tabbar = document.getElementById("tabbar");
  const useTab = !!tabbar && getComputedStyle(tabbar).display !== "none";
  const target = document.getElementById(useTab ? "tabCart" : "openCart");
  if (!target) return;
  const to = target.getBoundingClientRect();

  const dot = document.createElement("img");
  dot.src = productImg(productId);
  dot.className = "fly";
  dot.alt = "";
  document.body.append(dot);
  gsap.set(dot, { left: from.left + from.width / 2 - 40, top: from.top + from.height / 2 - 40 });

  const dx = to.left + to.width / 2 - from.left - from.width / 2;
  const dy = to.top + to.height / 2 - from.top - from.height / 2;
  gsap
    .timeline({
      onComplete: () => {
        dot.remove();
        gsap.fromTo(target, { scale: 1.35 }, { scale: 1, duration: 0.6, ease: "elastic.out(1,.4)" });
      },
    })
    .to(dot, { x: dx, duration: 0.7, ease: "power1.inOut" }, 0)
    .to(dot, { y: dy, duration: 0.7, ease: "back.in(1.3)" }, 0)
    .to(dot, { scale: 0.25, rotation: 240, duration: 0.7 }, 0);
}
