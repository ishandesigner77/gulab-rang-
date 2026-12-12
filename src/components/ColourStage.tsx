import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { RANG, productById } from "../data/products";
import { img } from "../lib/assets";
import { rupees } from "../lib/format";
import { useCart } from "../lib/cart";
import { useLang } from "../lib/i18n";
import { prefersReducedMotion } from "../hooks/useReducedMotion";

/** "Pick your rang": a full-width stage that changes colour with each plant. Tap, swipe, or just watch. */
export function ColourStage() {
  const { t } = useLang();
  const { add } = useCart();
  const [i, setI] = useState(0);
  const iRef = useRef(0);
  const touched = useRef(false);
  const onScreen = useRef(false);
  const root = useRef<HTMLDivElement>(null);
  const image = useRef<HTMLImageElement>(null);
  const startX = useRef<number | null>(null);

  const go = (n: number, byUser = false) => {
    if (byUser) touched.current = true;
    const next = (n + RANG.length) % RANG.length;
    iRef.current = next;
    setI(next);
  };

  // Pop the plant in whenever the colour changes.
  useEffect(() => {
    if (prefersReducedMotion() || !image.current) return;
    const tween = gsap.fromTo(
      image.current,
      { scale: 0.5, rotation: -18, opacity: 0 },
      { scale: 1, rotation: 0, opacity: 1, duration: 0.8, ease: "back.out(1.6)", overwrite: true },
    );
    return () => {
      tween.kill();
    };
  }, [i]);

  // Auto-advance while on screen, until the visitor touches it.
  useEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return;
    const io = new IntersectionObserver((e) => (onScreen.current = e[0].isIntersecting), { threshold: 0.5 });
    io.observe(el);
    const timer = window.setInterval(() => {
      if (onScreen.current && !touched.current && !document.hidden) go(iRef.current + 1);
    }, 3500);
    return () => {
      io.disconnect();
      window.clearInterval(timer);
    };
  }, []);

  const r = RANG[i];
  const product = productById(r.productId);

  return (
    <div id="rang" ref={root} style={{ backgroundColor: r.bg }}>
      <div className="rword" aria-hidden="true">{r.hindi}</div>
      <div className="rin wrap">
        <div className="rh">
          <h2>{t("Pick your rang")}</h2>
          <p>{t("Tap a colour")}</p>
        </div>
        <div
          className="stage"
          onPointerDown={(e) => (startX.current = e.clientX)}
          onPointerUp={(e) => {
            if (startX.current === null) return;
            go(iRef.current + (e.clientX > startX.current + 30 ? -1 : 1), true);
            startX.current = null;
          }}
        >
          <div className="orbit" />
          <img id="rimg" ref={image} src={img(r.image)} alt={t(r.line)} draggable={false} />
        </div>
        <div className="rinfo" aria-live="polite">
          <h3 id="rname">{t(r.name)}</h3>
          <p id="rline">{t(r.line)}</p>
          <div className="row">
            <b id="rprice">{rupees(product?.price ?? 0)}</b>
            <button className="btn light mag" id="radd" onClick={() => add(r.productId)}>
              {t("Add to cart")}
            </button>
          </div>
        </div>
        <div className="dots" id="dots">
          {RANG.map((c, n) => (
            <button key={c.name} aria-pressed={n === i} onClick={() => go(n, true)}>
              <i style={{ background: c.dot }} />
              <span>{t(c.name)}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
