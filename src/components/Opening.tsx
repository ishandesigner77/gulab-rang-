import { useEffect, useState } from "react";
import gsap from "gsap";
import { prefersReducedMotion } from "../hooks/useReducedMotion";
import { Picture } from "./Picture";

/**
 * The opening: a logo and bloom on green, then the bloom opens and the first screen assembles
 * (leaves slide in, arch rises, plant pops, headline lines rise). It is short and can never get stuck.
 */
export function Opening() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion()) {
      setDone(true);
      return;
    }
    const w = () => innerWidth;
    const intro = gsap.fromTo(".lbloom", { scale: 0.2, rotation: -120 }, { scale: 1, rotation: 0, duration: 0.8, ease: "back.out(1.4)" });
    let tl: gsap.core.Timeline | undefined;
    const start = window.setTimeout(() => {
      tl = gsap
        .timeline({ onComplete: () => setDone(true) })
        .to(".llogo", { opacity: 0, duration: 0.2 }, 0)
        .to(".lbloom", { scale: 11, rotation: 60, duration: 0.7, ease: "power3.in" }, 0)
        .to("#loader", { opacity: 0, duration: 0.45 }, 0.5)
        .set("#loader", { display: "none" })
        .from("#hero", { scale: 1.18, duration: 2.2, ease: "power3.out", clearProps: "transform" }, 0.55)
        .from(".fg.fl", { x: () => w() * 0.55, scale: 1.7, duration: 1.7, ease: "power3.inOut" }, 0.55)
        .from(".fg.fr_", { x: () => -w() * 0.55, scale: 1.7, duration: 1.7, ease: "power3.inOut" }, 0.55)
        .from(".l2", { x: () => w() * 0.4, scale: 1.5, duration: 2.1, ease: "power3.inOut" }, 0.55)
        .from(".r2", { x: () => -w() * 0.4, scale: 1.5, duration: 2.1, ease: "power3.inOut" }, 0.55)
        .from(".arch", { yPercent: 105, duration: 1.1, ease: "power4.out" }, 1.2)
        .from("#hplant", { scale: 0, rotation: -20, duration: 1.2, ease: "elastic.out(1,.55)" }, 1.7)
        .from(".rays", { opacity: 0, scale: 0.3, duration: 1.4 }, 1.5)
        .from(".ln > span", { yPercent: 115, rotation: 7, stagger: 0.14, duration: 0.9, ease: "power4.out" }, 1.6)
        .from("#hero p, #hero .row > *", { y: 30, opacity: 0, stagger: 0.09, duration: 0.55 }, 2.1)
        .from(".pick,.hpill", { scale: 0, stagger: 0.12, duration: 0.6, ease: "back.out(2)", clearProps: "scale" }, 2.2)
        .from("header", { yPercent: -100, duration: 0.5, clearProps: "transform" }, 2.2);
    }, 1100);
    // Safety net: never leave the cover on the page.
    const safety = window.setTimeout(() => setDone(true), 6000);
    return () => {
      window.clearTimeout(start);
      window.clearTimeout(safety);
      intro.kill();
      tl?.kill();
    };
  }, []);

  if (done) return null;
  return (
    <div id="loader">
      <Picture className="lbloom" name="bloom" />
      <Picture className="llogo" name="logo" alt="Gulab Rang" />
    </div>
  );
}
