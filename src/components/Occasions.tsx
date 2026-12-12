import type { BulkType, Occasion } from "../data/products";
import { useLang } from "../lib/i18n";
import { Picture } from "./Picture";

interface Props {
  onOccasion: (o: Occasion) => void;
  onBulk: (b: BulkType) => void;
}

export function Occasions({ onOccasion, onBulk }: Props) {
  const { t } = useLang();
  return (
    <section className="wrap">
      <h2>{t("For the day that matters")}</h2>
      <div className="occ">
        <a href="#gift" onClick={() => onOccasion("Housewarming")}>
          <Picture name="housewarming" alt={t("Money plant by a doorway with a diya")} />
          <h3>{t("Housewarming")}</h3>
          <p>{t("A money plant for the new doorstep.")}</p>
        </a>
        <a href="#bulk" onClick={() => onBulk("Wedding return gifts")}>
          <Picture name="wedding" alt={t("Small potted plants as wedding return gifts")} />
          <h3>{t("Wedding return gifts")}</h3>
          <p>{t("Small potted plants for every guest.")}</p>
        </a>
        <a href="#bulk" onClick={() => onBulk("Corporate gifting")}>
          <Picture name="corporate" alt={t("Row of wrapped desk plants")} />
          <h3>{t("Office gifting")}</h3>
          <p>{t("Desk plants for teams and clients.")}</p>
        </a>
      </div>
    </section>
  );
}
