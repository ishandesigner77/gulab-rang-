import { useLang } from "../lib/i18n";

/** Shown after an order is sent, in case the browser blocked the WhatsApp tab. */
export function WhatsAppFallback({ href }: { href: string }) {
  const { t } = useLang();
  if (!href) return null;
  return (
    <a
      className="walink"
      href={href}
      target="_blank"
      rel="noopener"
      style={{ display: "block", marginTop: 12, fontWeight: 700, textDecoration: "underline" }}
    >
      {t("WhatsApp didn't open? Tap here")}
    </a>
  );
}
