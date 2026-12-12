import type { Filter } from "../data/products";
import { useLang } from "../lib/i18n";
import { Picture } from "./Picture";

interface Props {
  onPick: (f: Filter) => void;
}

export function Footer({ onPick }: Props) {
  const { t } = useLang();
  const shop = (f: Filter, label: string) => (
    <a
      href="#shop"
      onClick={(e) => {
        e.preventDefault();
        onPick(f);
      }}
    >
      {t(label)}
    </a>
  );
  return (
    <footer>
      <Picture className="float f1" name="r_redhib" />
      <Picture className="float f2" name="bloom" />
      <div className="big" aria-hidden="true">Gulab Rang</div>
      <div className="wrap">
        <div className="foot">
          <div>
            <Picture className="lg" name="logo-full" alt="Gulab Rang Living Gifts" />
            <p style={{ marginTop: 14 }}>{t("Nursery plants and living gifts.")}</p>
          </div>
          <div>
            <h3>{t("Shop")}</h3>
            {shop("Flowering", "Flowering plants")}
            {shop("Foliage", "Foliage plants")}
            {shop("Pots & care", "Pots and care")}
          </div>
          <div>
            <h3>{t("Help")}</h3>
            <a href="#care">{t("Plant care")}</a>
            <a href="#gift">{t("Make a gift")}</a>
            <a href="#bulk">{t("Bulk orders")}</a>
          </div>
        </div>
        <div className="legal">{t("© 2026 Gulab Rang. Prices shown are in Indian rupees.")}</div>
      </div>
    </footer>
  );
}
