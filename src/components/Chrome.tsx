import { useEffect, useState } from "react";
import { WHATSAPP } from "../config";
import { useCart } from "../lib/cart";
import { useLang } from "../lib/i18n";

/** Small pieces that float over the page: toast, WhatsApp help button and the phone tab bar. */
export function Toast() {
  const { t } = useLang();
  const { toast } = useCart();
  return (
    <div className={toast ? "toast on" : "toast"} id="toast" role="status">
      {toast ? t(toast) : ""}
    </div>
  );
}

export function HelpButton() {
  const { t } = useLang();
  const [top, setTop] = useState(true);
  useEffect(() => {
    const on = () => setTop(scrollY < 200);
    on();
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);
  // On phones the button hides over the first screen so it never covers the main buttons (see CSS: body.top).
  useEffect(() => {
    document.body.classList.toggle("top", top);
    return () => document.body.classList.remove("top");
  }, [top]);
  return (
    <button
      id="help"
      aria-label={t("WhatsApp help")}
      onClick={() => {
        const a = document.createElement("a");
        a.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent("Namaste, mujhe plant ke baare mein madad chahiye.")}`;
        a.target = "_blank";
        a.rel = "noopener";
        a.click();
      }}
    >
      <svg viewBox="0 0 24 24"><path d="M21 12a9 9 0 0 1-13.5 7.8L3 21l1.3-4.3A9 9 0 1 1 21 12z" /></svg>
      <span>{t("Help")}</span>
    </button>
  );
}

export function TabBar() {
  const { t } = useLang();
  const { count, openCart } = useCart();
  return (
    <nav id="tabbar">
      <a href="#top">
        <svg viewBox="0 0 24 24"><path d="M3 11l9-8 9 8M5 10v11h14V10" /></svg>
        <span>{t("Home")}</span>
      </a>
      <a href="#shop">
        <svg viewBox="0 0 24 24"><path d="M7 14h10l-1.5 7h-7zM12 14V8M12 8C12 4 9 3 5 3c0 4 3 5 7 5zM12 10c0-3 2-4 6-4 0 3-2 4-6 4z" /></svg>
        <span>{t("Plants")}</span>
      </a>
      <a href="#gift">
        <svg viewBox="0 0 24 24"><path d="M4 10h16v11H4zM3 7h18v3H3zM12 7v14M12 7C10 2 5 3 7 7M12 7c2-5 7-4 5 0" /></svg>
        <span>{t("Gift")}</span>
      </a>
      <button id="tabCart" type="button" onClick={openCart}>
        <svg viewBox="0 0 24 24"><path d="M5 8h14l-1 13H6zM9 8V6a3 3 0 0 1 6 0v2" /></svg>
        <span>{t("Cart")}</span>
        <b id="tabCount">{count}</b>
      </button>
    </nav>
  );
}
