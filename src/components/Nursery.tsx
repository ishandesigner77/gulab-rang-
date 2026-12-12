import { useRef } from "react";
import { NURSERY_PHOTOS } from "../data/products";
import { useLang } from "../lib/i18n";
import { Picture } from "./Picture";

/** Unstaged nursery photos in a swipeable strip. */
export function Nursery() {
  const { t } = useLang();
  const track = useRef<HTMLDivElement>(null);
  const slide = (dir: number) =>
    track.current?.scrollBy({ left: dir * Math.min(800, innerWidth * 0.7), behavior: "smooth" });
  return (
    <section id="nursery" className="beds">
      <div className="wrap">
        <h2>{t("Straight from our beds")}</h2>
        <p className="lead">{t("Unstaged photos from the nursery.")}</p>
      </div>
      <div className="track" ref={track}>
        <div className="strip" id="strip">
          {NURSERY_PHOTOS.map(([id, name]) => (
            <figure key={id}>
              <Picture name={id} alt={`${t(name)} ${t("at the nursery")}`} loading="lazy" />
              <figcaption>{t(name)}</figcaption>
            </figure>
          ))}
        </div>
      </div>
      <div className="arrows">
        <button type="button" onClick={() => slide(-1)} aria-label={t("Previous photos")}>
          <svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" /></svg>
        </button>
        <button type="button" onClick={() => slide(1)} aria-label={t("Next photos")}>
          <svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" /></svg>
        </button>
      </div>
    </section>
  );
}
