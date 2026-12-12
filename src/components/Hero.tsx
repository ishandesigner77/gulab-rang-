import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { HERO_SLIDES, productById } from "../data/products";
import { img, toneStyle } from "../lib/assets";
import { rupees } from "../lib/format";
import { useLang } from "../lib/i18n";
import { prefersReducedMotion } from "../hooks/useReducedMotion";
import { Picture } from "./Picture";

interface Props {
  onView: (id: string) => void;
}

/** The first screen: foliage, a colour arch that shows one plant after another, and the headline. */
export function Hero({ onView }: Props) {
  const { t } = useLang();
  const root = useRef<HTMLDivElement>(null);
  const plant = useRef<HTMLImageElement>(null);
  const [index, setIndex] = useState(0);
  const indexRef = useRef(0);
  const holdUntil = useRef(0);

  const slide = HERO_SLIDES[index];
  const product = productById(slide.id);

  const show = (to: number) => {
    const next = (to + HERO_SLIDES.length) % HERO_SLIDES.length;
    indexRef.current = next;
    const s = HERO_SLIDES[next];
    if (prefersReducedMotion() || !plant.current) {
      setIndex(next);
      return;
    }
    gsap
      .timeline()
      .to(plant.current, { scale: 0.3, rotation: 12, opacity: 0, duration: 0.35, ease: "power2.in" })
      .add(() => setIndex(next))
      .fromTo(
        plant.current,
        { scale: 0.3, rotation: -12, opacity: 0 },
        { scale: 1, rotation: 0, opacity: 1, duration: 0.9, ease: "back.out(1.7)" },
      )
      .to(root.current?.querySelector(".arch") ?? null, { backgroundColor: s.tone, duration: 0.5 }, "<");
  };

  // Show the next plant every few seconds while the first screen is in view.
  useEffect(() => {
    if (prefersReducedMotion()) return;
    HERO_SLIDES.forEach((s) => {
      new Image().src = img(s.image);
    });
    const timer = window.setInterval(() => {
      const dialogOpen = [...document.querySelectorAll("dialog")].some((d) => d.open);
      if (scrollY < innerHeight * 0.6 && !document.hidden && Date.now() > holdUntil.current && !dialogOpen) {
        show(indexRef.current + 1);
      }
    }, 4200);
    return () => window.clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // The foreground leaves and cards drift a little with the mouse.
  useEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return;
    const targets: [string, number][] = [[".arch", -14], [".bush", 18], [".pk1", 34], [".pk2", 44], [".fg", 40]];
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const x = e.clientX / innerWidth - 0.5;
      const y = e.clientY / innerHeight - 0.5;
      targets.forEach(([sel, d]) => gsap.to(el.querySelectorAll(sel), { x: x * d, y: y * d * 0.5, duration: 0.9, overwrite: "auto" }));
    };
    el.addEventListener("pointermove", move);
    return () => el.removeEventListener("pointermove", move);
  }, []);

  const money = productById("money");
  const pink = productById("pinksyn");

  return (
    <div id="hero" ref={root}>
      <Picture className="vine v1" name="vine" />
      <Picture className="vine v2" name="vine" />
      <div className="halo" />
      <div className="arch" aria-hidden="true">
        <span>गुलाब रंग</span>
      </div>
      <div className="rays" aria-hidden="true" />
      <Picture className="fg2 l2" name="fg_left" />
      <Picture className="fg2 r2" name="fg_right" />
      <div className="bush">
        <img
          id="hplant"
          ref={plant}
          src={img(slide.image)}
          alt={t("Plant from the Gulab Rang nursery")}
          onClick={() => {
            holdUntil.current = Date.now() + 9000;
            show(indexRef.current + 1);
          }}
        />
      </div>
      <button className="hpill" id="hpill" onClick={() => onView(slide.id)}>
        <b id="hname">{t(product?.name ?? "")}</b>
        <em id="hprice">{rupees(product?.price ?? 0)}</em>
      </button>
      <button className="pick pk1" onClick={() => onView("money")}>
        <Picture name="k_money" />
        <span>
          <b>{t(money?.name ?? "")}</b>
          <em>{rupees(money?.price ?? 0)}</em>
        </span>
      </button>
      <button className="pick pk2" style={toneStyle("s_pinksyn")} onClick={() => onView("pinksyn")}>
        <Picture name="s_pinksyn" />
        <span>
          <b>{t(pink?.name ?? "")}</b>
          <em>{rupees(pink?.price ?? 0)}</em>
        </span>
      </button>
      <Picture className="fg fl" name="fg_left" />
      <Picture className="fg fr_" name="fg_right" />
      <div className="copy wrap">
        <h1>
          <span className="ln"><span>{t("Gift something")}</span></span>
          <span className="ln"><span>{t("that keeps")}</span></span>
          <span className="ln"><span>{t("growing.")}</span></span>
        </h1>
        <p>{t("Plants from the Gulab Rang nursery, for your own home or wrapped with your words for someone else's.")}</p>
        <div className="row">
          <a className="btn lime mag" href="#shop">{t("Shop plants")}</a>
          <a className="btn ghost mag" href="#gift">{t("Make a gift")}</a>
        </div>
      </div>
      <Picture className="portal" name="bloom" />
    </div>
  );
}
