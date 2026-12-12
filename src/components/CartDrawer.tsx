import { useState, type FormEvent } from "react";
import { productById } from "../data/products";
import { pictureName } from "../lib/assets";
import { useCart } from "../lib/cart";
import { rupees } from "../lib/format";
import { useLang } from "../lib/i18n";
import { cartTotal, lineTotal, openWhatsApp, orderText, waLink } from "../lib/whatsapp";
import { Modal } from "./Modal";
import { Picture } from "./Picture";
import { WhatsAppFallback } from "./WhatsAppFallback";

/** The cart. Ordering builds a WhatsApp message to the nursery number. */
export function CartDrawer() {
  const { t } = useLang();
  const { items, change, cartOpen, closeCart } = useCart();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [link, setLink] = useState("");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const text = orderText(items, { name, phone, address });
    setLink(waLink(text));
    openWhatsApp(text);
  };

  return (
    <Modal open={cartOpen} onClose={closeCart} className="drawer" id="cart" label={t("Cart")}>
      <div className="inside">
        <button className="x" onClick={closeCart} aria-label={t("Close")}>
          ×
        </button>
        <h2 style={{ fontSize: 28 }}>{t("Your cart")}</h2>
        <div id="items" style={{ clear: "both", paddingTop: 8 }}>
          {items.length ? (
            items.map((i, n) => {
              const p = productById(i.id);
              if (!p) return null;
              return (
                <div className="item" key={`${i.id}-${n}`}>
                  <Picture name={pictureName(i.id)} />
                  <div>
                    <b>{t(p.name)}</b>
                    {i.gift && <small>{t(`Gift for ${i.gift.to || "someone special"}: ${i.gift.msg}`)}</small>}
                    <div className="qty">
                      <button onClick={() => change(n, -1)} aria-label={t("Remove one")}>−</button>
                      {i.q}
                      <button onClick={() => change(n, 1)} aria-label={t("Add one")}>+</button>
                    </div>
                  </div>
                  <b>{rupees(lineTotal(i))}</b>
                </div>
              );
            })
          ) : (
            <p className="empty">{t("Your cart is empty. Add a plant to start.")}</p>
          )}
        </div>
        <form id="oForm" style={{ marginTop: 18 }} hidden={!items.length} onSubmit={submit}>
          <div className="total" style={{ marginBottom: 16 }}>
            <span>{t("Total before delivery")}</span>
            <strong id="sum">{rupees(cartTotal(items))}</strong>
          </div>
          <div className="f">
            <label htmlFor="oName">{t("Name")}</label>
            <input id="oName" required autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div className="f">
            <label htmlFor="oPhone">{t("Phone")}</label>
            <input id="oPhone" required type="tel" pattern="[0-9+ ]{10,15}" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} />
          </div>
          <div className="f">
            <label htmlFor="oAddr">{t("Delivery address")}</label>
            <textarea id="oAddr" rows={3} required autoComplete="street-address" value={address} onChange={(e) => setAddress(e.target.value)} />
          </div>
          <button className="btn" style={{ width: "100%" }}>{t("Order on WhatsApp")}</button>
          <WhatsAppFallback href={link} />
        </form>
      </div>
    </Modal>
  );
}
