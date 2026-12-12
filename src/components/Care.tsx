import { CARE_TIPS } from "../data/products";
import { useLang } from "../lib/i18n";

export function Care() {
  const { t } = useLang();
  return (
    <section id="care" className="wrap care">
      <div>
        <h2>{t("Keep it alive")}</h2>
        <p className="lead">{t("Four habits cover most of the plants here.")}</p>
      </div>
      <div className="acc">
        <svg className="stem" viewBox="0 0 60 400" preserveAspectRatio="none" aria-hidden="true">
          <path d="M30 400C0 330 60 290 30 220C2 150 58 100 30 0" />
        </svg>
        {CARE_TIPS.map(([title, text], n) => (
          <details key={title} open={n === 0 || undefined}>
            <summary>{t(title)}</summary>
            <p>{t(text)}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
