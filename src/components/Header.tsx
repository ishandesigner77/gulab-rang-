import { useCart } from "../lib/cart";
import { useLang } from "../lib/i18n";
import { Picture } from "./Picture";

const NAV: [string, string][] = [
  ["#shop", "Plants"],
  ["#gift", "Make a gift"],
  ["#nursery", "Our nursery"],
  ["#care", "Plant care"],
  ["#bulk", "Bulk orders"],
];

interface Props {
  query: string;
  onQuery: (q: string) => void;
}

export function Header({ query, onQuery }: Props) {
  const { t, lang, setLang } = useLang();
  const { count, openCart } = useCart();
  return (
    <header>
      <div className="wrap bar">
        <a className="logo" href="#top">
          <Picture name="logo" alt="Gulab Rang" />
        </a>
        <nav>
          {NAV.map(([href, label]) => (
            <a key={href} href={href}>
              {t(label)}
            </a>
          ))}
        </nav>
        <label className="search">
          <svg viewBox="0 0 24 24">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-4-4" />
          </svg>
          <input
            id="q"
            type="search"
            placeholder={t("Search plants")}
            aria-label={t("Search plants")}
            value={query}
            onChange={(e) => onQuery(e.target.value)}
          />
        </label>
        <div id="lang" role="group" aria-label="Language / भाषा">
          <button type="button" aria-pressed={lang === "hi"} onClick={() => setLang("hi")}>
            हिंदी
          </button>
          <button type="button" aria-pressed={lang === "en"} onClick={() => setLang("en")}>
            English
          </button>
        </div>
        <button className="cartbtn" id="openCart" aria-label={t("Open cart")} onClick={openCart}>
          <svg viewBox="0 0 24 24">
            <path d="M5 8h14l-1 13H6zM9 8V6a3 3 0 0 1 6 0v2" />
          </svg>
          <b id="count">{count}</b>
        </button>
      </div>
    </header>
  );
}
