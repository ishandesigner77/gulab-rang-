import { useRef, useState, type FormEvent } from "react";
import gsap from "gsap";
import { GIFT_PLANTS, OCCASIONS, OCCASION_MESSAGE, productById, type Occasion } from "../data/products";
import { WRAP } from "../config";
import { pictureName, toneStyle } from "../lib/assets";
import { rupees } from "../lib/format";
import { useCart } from "../lib/cart";
import { useLang } from "../lib/i18n";
import { prefersReducedMotion } from "../hooks/useReducedMotion";
import { Picture } from "./Picture";

interface Props {
  occasion: Occasion;
  onOccasion: (o: Occasion) => void;
}

/** Choose a plant, write the tag, watch it get wrapped, add it to the cart. */
export function GiftMaker({ occasion, onOccasion }: Props) {
  const { t } = useLang();
  const { add } = useCart();
  const [plant, setPlant] = useState("pinksyn");
  const [to, setTo] = useState("");
  const [from, setFrom] = useState("");
  const [msg, setMsg] = useState("");
  const preview = useRef<HTMLDivElement>(null);
  const wrapping = useRef(false);

  const product = productById(plant);
  const message = msg || OCCASION_MESSAGE[occasion];
  const calm = prefersReducedMotion();

  const swing = (a: number) => {
    if (calm) return;
    gsap.fromTo(".hang", { rotation: -4 + a }, { rotation: -4, duration: 1.6, ease: "elastic.out(1,.2)", overwrite: true });
  };

  const addGift = () => add(plant, { to, from, msg: message, occ: occasion });

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (calm) return addGift();
    if (wrapping.current) return;
    wrapping.current = true;
    const box = preview.current;
    if (!box) return addGift();
    const paths = box.querySelectorAll(".wrapfx path");
    gsap.set(paths, { strokeDasharray: 1200, strokeDashoffset: 1200 });
    const small = innerWidth < 900;
    if (small) box.scrollIntoView({ behavior: "smooth", block: "center" });
    gsap
      .timeline({ delay: small ? 0.7 : 0, onComplete: () => (wrapping.current = false) })
      .set(".wrapfx", { visibility: "visible", opacity: 1, y: 0 })
      .fromTo(".wrapfx .p1", { xPercent: -100 }, { xPercent: 0, duration: 0.5, ease: "power2.inOut" }, 0)
      .fromTo(".wrapfx .p2", { xPercent: 100 }, { xPercent: 0, duration: 0.5, ease: "power2.inOut" }, 0.15)
      .to(paths, { strokeDashoffset: 0, duration: 0.5, stagger: 0.14 }, 0.55)
      .call(() => {
        swing(20);
        addGift();
      })
      .to(".wrapfx", { y: -40, opacity: 0, duration: 0.4 }, "+=1.2")
      .set(".wrapfx", { visibility: "hidden" });
  };

  return (
    <section id="gift" className="gift">
      <div className="wrap">
        <h2>{t("Make it a living gift")}</h2>
        <p className="lead">{t("Choose a plant, write the tag, and see it as you type.")}</p>
        <div className="maker">
          <div className="preview" ref={preview}>
            <Picture id="gImg" name={pictureName(plant)} alt={t("Chosen gift plant")} />
            <div className="wrapfx" aria-hidden="true">
              <i className="p1" />
              <i className="p2" />
              <svg viewBox="0 0 100 125" preserveAspectRatio="none">
                <path d="M50 0V125" />
                <path d="M0 78H100" />
                <path d="M50 78C20 48 8 82 50 78C92 82 80 48 50 78" />
                <path d="M50 78L34 104M50 78L66 104" />
              </svg>
            </div>
            <div className="hang" aria-live="polite">
              <div className="to" id="pTo">{t(`Dear ${to || "Priya"},`)}</div>
              <div id="pMsg">{t(message)}</div>
              <div className="fr" id="pFrom">{t(`from ${from || "you"}`)}</div>
            </div>
          </div>
          <form id="gForm" onSubmit={submit} onInput={() => swing(5)}>
            <div className="f">
              <label>{t("Plant")}</label>
              <div className="picks" id="picks">
                {GIFT_PLANTS.map((id) => (
                  <button
                    type="button"
                    key={id}
                    className={pictureName(id).startsWith("s_") ? "studio" : undefined}
                    style={toneStyle(pictureName(id))}
                    aria-label={t(productById(id)?.name ?? id)}
                    aria-pressed={id === plant}
                    onClick={() => {
                      setPlant(id);
                      if (!calm) {
                        gsap.fromTo("#gImg", { scale: 1.2, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.5 });
                        swing(14);
                      }
                    }}
                  >
                    <Picture name={pictureName(id)} />
                  </button>
                ))}
              </div>
            </div>
            <div className="f">
              <label htmlFor="occ">{t("Occasion")}</label>
              <select id="occ" value={occasion} onChange={(e) => onOccasion(e.target.value as Occasion)}>
                {OCCASIONS.map((o) => (
                  <option key={o} value={o}>{t(o)}</option>
                ))}
              </select>
            </div>
            <div className="two">
              <div className="f">
                <label htmlFor="to">{t("To")}</label>
                <input id="to" maxLength={24} placeholder={t("Priya")} value={to} onChange={(e) => setTo(e.target.value)} />
              </div>
              <div className="f">
                <label htmlFor="from">{t("From")}</label>
                <input id="from" maxLength={24} placeholder={t("Your name")} value={from} onChange={(e) => setFrom(e.target.value)} />
              </div>
            </div>
            <div className="f">
              <label htmlFor="msg">{t("Message")}</label>
              <textarea id="msg" rows={3} maxLength={90} value={msg} onChange={(e) => setMsg(e.target.value)} />
            </div>
            <div className="total">
              <div>
                <strong id="gPrice">{rupees((product?.price ?? 0) + WRAP)}</strong>
                <div>{t(`including ${rupees(WRAP)} gift wrap and tag`)}</div>
              </div>
              <button className="btn lime">{t("Add gift to cart")}</button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
