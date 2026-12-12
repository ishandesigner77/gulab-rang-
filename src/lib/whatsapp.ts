import { WHATSAPP, WRAP } from "../config";
import { productById } from "../data/products";
import { rupees } from "./format";
import type { CartItem } from "./cart";

export const lineTotal = (i: CartItem): number => ((productById(i.id)?.price ?? 0) + (i.gift ? WRAP : 0)) * i.q;
export const cartTotal = (items: CartItem[]): number => items.reduce((a, i) => a + lineTotal(i), 0);

export function waLink(text: string): string {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
}

export function orderText(items: CartItem[], c: { name: string; phone: string; address: string }): string {
  const lines = items.map((i) => {
    const name = productById(i.id)?.name ?? i.id;
    const gift = i.gift ? `\n  Gift (${i.gift.occ}) to ${i.gift.to}, from ${i.gift.from}: "${i.gift.msg}"` : "";
    return `${i.q} x ${name} = ${rupees(lineTotal(i))}${gift}`;
  });
  return `New Gulab Rang order\n\n${lines.join("\n")}\n\nTotal before delivery: ${rupees(cartTotal(items))}\nName: ${c.name}\nPhone: ${c.phone}\nAddress: ${c.address}`;
}

export function bulkText(b: { type: string; qty: string; date: string; name: string }): string {
  return `Bulk enquiry: ${b.type}\nPlants: ${b.qty}\nNeeded by: ${b.date}\nName: ${b.name}`;
}

/** Open WhatsApp in a new tab. */
export function openWhatsApp(text: string): void {
  const a = document.createElement("a");
  a.href = waLink(text);
  a.target = "_blank";
  a.rel = "noopener";
  a.click();
}
