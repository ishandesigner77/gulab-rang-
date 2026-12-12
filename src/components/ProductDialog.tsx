import { LIGHT_LABEL, WATER_LABEL, productById } from "../data/products";
import { pictureName } from "../lib/assets";
import { rupees } from "../lib/format";
import { useCart } from "../lib/cart";
import { useLang } from "../lib/i18n";
import { Modal } from "./Modal";
import { Picture } from "./Picture";

interface Props {
  productId: string | null;
  onClose: () => void;
}

/** Light, water and pet-safety details for one plant. */
export function ProductDialog({ productId, onClose }: Props) {
  const { t } = useLang();
  const { add } = useCart();
  const p = productId ? productById(productId) : undefined;
  return (
    <Modal open={!!p} onClose={onClose} className="modal" id="pd">
      {p && (
        <div className="pd">
          <Picture name={pictureName(p.id)} alt={t(p.name)} />
          <div className="inside">
            <button className="x" onClick={onClose} aria-label={t("Close")}>
              ×
            </button>
            <h2 style={{ fontSize: 30, marginTop: 44 }}>{t(p.name)}</h2>
            <p className="lead">{t(p.line)}</p>
            <dl>
              {p.light && p.water ? (
                <>
                  <dt>{t("Light")}</dt>
                  <dd>{t(LIGHT_LABEL[p.light])}</dd>
                  <dt>{t("Water")}</dt>
                  <dd>{t(WATER_LABEL[p.water])}</dd>
                </>
              ) : null}
              {p.pet !== null && (
                <>
                  <dt>{t("Pets")}</dt>
                  <dd>{t(p.pet ? "Generally considered pet-safe" : "Keep away from pets; harmful if chewed")}</dd>
                </>
              )}
            </dl>
            <p className="price" style={{ marginBottom: 14 }}>
              {rupees(p.price)}
            </p>
            <button
              className="btn"
              onClick={() => {
                add(p.id);
                onClose();
              }}
            >
              {t("Add to cart")}
            </button>
          </div>
        </div>
      )}
    </Modal>
  );
}
