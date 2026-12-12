import { MARQUEE_NAMES } from "../data/products";
import { useLang } from "../lib/i18n";
import { Picture } from "./Picture";

/** A slow ribbon of plant names. */
export function Marquee() {
  const { t } = useLang();
  const row = [...MARQUEE_NAMES, ...MARQUEE_NAMES];
  return (
    <div className="marq" aria-hidden="true">
      <div>
        {row.map((n, k) => (
          <span key={`n${k}`}>{t(n)}</span>
        )).flatMap((s, k) => [s, <Picture key={`b${k}`} name="bloom" />])}
      </div>
    </div>
  );
}
