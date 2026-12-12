import { useLang } from "../lib/i18n";

const STEPS: { icon: string; title: string; text: string }[] = [
  {
    icon: "M7 14h10l-1.5 7h-7zM12 14V8M12 8C12 4 9 3 5 3c0 4 3 5 7 5zM12 10c0-3 2-4 6-4 0 3-2 4-6 4z",
    title: "Choose a plant",
    text: "Tap the plant you like",
  },
  { icon: "M5 8h14l-1 13H6zM9 8V6a3 3 0 0 1 6 0v2M12 11v6M9 14h6", title: "Add to cart", text: "Press the green button" },
  {
    icon: "M21 12a9 9 0 0 1-13.5 7.8L3 21l1.3-4.3A9 9 0 1 1 21 12z",
    title: "Send on WhatsApp",
    text: "Your order goes straight to the nursery",
  },
];

export function Steps() {
  const { t } = useLang();
  return (
    <ol className="steps wrap" aria-label={t("Order in 3 easy steps")}>
      {STEPS.map((s) => (
        <li key={s.title}>
          <svg viewBox="0 0 24 24">
            <path d={s.icon} />
          </svg>
          <b>{t(s.title)}</b>
          <span>{t(s.text)}</span>
        </li>
      ))}
    </ol>
  );
}
