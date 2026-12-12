import { useState, type FormEvent } from "react";
import { BULK_TYPES, type BulkType } from "../data/products";
import { useLang } from "../lib/i18n";
import { bulkText, openWhatsApp, waLink } from "../lib/whatsapp";
import { Picture } from "./Picture";
import { WhatsAppFallback } from "./WhatsAppFallback";

interface Props {
  type: BulkType;
  onType: (t: BulkType) => void;
}

/** Enquiry form for weddings, offices and events. The message opens in WhatsApp. */
export function Bulk({ type, onType }: Props) {
  const { t } = useLang();
  const [qty, setQty] = useState("");
  const [date, setDate] = useState("");
  const [name, setName] = useState("");
  const [link, setLink] = useState("");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const text = bulkText({ type, qty, date, name });
    setLink(waLink(text));
    openWhatsApp(text);
  };

  return (
    <section id="bulk" className="wrap">
      <div className="bulk">
        <Picture name="gift" alt={t("Plant wrapped in kraft paper with a red ribbon")} />
        <form id="bForm" onSubmit={submit}>
          <h2>{t("Ordering for many?")}</h2>
          <p className="lead" style={{ marginBottom: 24 }}>
            {t("Tell us the count and date. The message opens in WhatsApp, ready to send.")}
          </p>
          <div className="f">
            <label htmlFor="bType">{t("Order for")}</label>
            <select id="bType" value={type} onChange={(e) => onType(e.target.value as BulkType)}>
              {BULK_TYPES.map((b) => (
                <option key={b} value={b}>{t(b)}</option>
              ))}
            </select>
          </div>
          <div className="two">
            <div className="f">
              <label htmlFor="bQty">{t("Number of plants")}</label>
              <input id="bQty" type="number" min={10} required placeholder="100" value={qty} onChange={(e) => setQty(e.target.value)} />
            </div>
            <div className="f">
              <label htmlFor="bDate">{t("Needed by")}</label>
              <input id="bDate" type="date" required value={date} onChange={(e) => setDate(e.target.value)} />
            </div>
          </div>
          <div className="f">
            <label htmlFor="bName">{t("Your name")}</label>
            <input id="bName" required value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <button className="btn">{t("Send enquiry")}</button>
          <WhatsAppFallback href={link} />
        </form>
      </div>
    </section>
  );
}
