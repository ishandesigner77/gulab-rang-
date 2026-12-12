import { FILTERS, PRODUCTS, type Filter, type Product } from "../data/products";
import { pictureName, toneStyle } from "../lib/assets";
import { rupees } from "../lib/format";
import { useCart } from "../lib/cart";
import { useLang } from "../lib/i18n";
import { Picture } from "./Picture";

interface Props {
  query: string;
  filter: Filter;
  onFilter: (f: Filter) => void;
  onView: (id: string) => void;
}

export function visibleProducts(query: string, filter: Filter): Product[] {
  const q = query.trim().toLowerCase();
  return PRODUCTS.filter((p) =>
    q ? (p.name + p.line + p.cat + p.tags).toLowerCase().includes(q) : filter === "All" || p.cat === filter || p.tags.includes(filter),
  );
}

function Card({ p, onView }: { p: Product; onView: (id: string) => void }) {
  const { t } = useLang();
  const { add } = useCart();
  const studio = pictureName(p.id).startsWith("s_");
  return (
    <article className="card">
      <button className={studio ? "ph studio" : "ph"} style={toneStyle(pictureName(p.id))} onClick={() => onView(p.id)} aria-label={`${t("See")} ${t(p.name)}`}>
        <Picture name={pictureName(p.id)} alt={t(p.name)} loading="lazy" />
        {p.sample && <span className="tag">{t("Sample image")}</span>}
      </button>
      <h3>{t(p.name)}</h3>
      <small>{t(p.line)}</small>
      <div className="buy">
        <span className="price">{rupees(p.price)}</span>
        <button className="add" onClick={() => add(p.id)}>
          {t("Add")}
        </button>
      </div>
    </article>
  );
}

export function Shop({ query, filter, onFilter, onView }: Props) {
  const { t } = useLang();
  const list = visibleProducts(query, filter);
  return (
    <section id="shop" className="wrap">
      <h2>{t("Pick your plant")}</h2>
      <p className="lead">{t("Tap a photo to see light, water and pet safety before you buy.")}</p>
      <div className="tools" id="tools">
        {FILTERS.map((f) => (
          <button key={f} className="chip" aria-pressed={f === filter} onClick={() => onFilter(f)}>
            {t(f)}
          </button>
        ))}
      </div>
      <div className="grid" id="grid">
        {list.length ? (
          list.map((p) => <Card key={p.id} p={p} onView={onView} />)
        ) : (
          <p className="empty">{t('No plant matches that. Try "money plant" or "hibiscus".')}</p>
        )}
      </div>
      <p className="note">{t('Items marked "Sample image" show an illustration, not the exact plant in stock.')}</p>
    </section>
  );
}
