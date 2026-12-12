import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { productById, type Occasion } from "../data/products";

export interface GiftDetails {
  to: string;
  from: string;
  msg: string;
  occ: Occasion | string;
}

export interface CartItem {
  id: string;
  q: number;
  gift?: GiftDetails;
}

interface CartValue {
  items: CartItem[];
  count: number;
  add: (id: string, gift?: GiftDetails) => void;
  /** Change the quantity of the line at `index` by `delta`. Removes it at zero. */
  change: (index: number, delta: number) => void;
  clear: () => void;
  toast: string;
  cartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
}

const Ctx = createContext<CartValue | null>(null);
const KEY = "gr-cart";

function load(): CartItem[] {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? "[]") as CartItem[];
    return Array.isArray(raw) ? raw.filter((i) => i && productById(i.id) && i.q > 0) : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children, onAdded }: { children: ReactNode; onAdded?: (id: string) => void }) {
  const [items, setItems] = useState<CartItem[]>(load);
  const [toast, setToast] = useState("");
  const [cartOpen, setCartOpen] = useState(false);
  const timer = useRef<number>();

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(items));
    } catch {
      /* private mode: ignore */
    }
  }, [items]);

  const say = useCallback((text: string) => {
    setToast(text);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setToast(""), 1800);
  }, []);

  const add = useCallback(
    (id: string, gift?: GiftDetails) => {
      setItems((cur) => {
        const same = !gift ? cur.findIndex((i) => i.id === id && !i.gift) : -1;
        if (same >= 0) return cur.map((i, n) => (n === same ? { ...i, q: i.q + 1 } : i));
        return [...cur, { id, q: 1, gift }];
      });
      say(gift ? "Gift added to cart" : "Added to cart");
      onAdded?.(id);
    },
    [say, onAdded],
  );

  const change = useCallback((index: number, delta: number) => {
    setItems((cur) => cur.flatMap((i, n) => (n !== index ? [i] : i.q + delta < 1 ? [] : [{ ...i, q: i.q + delta }])));
  }, []);

  const value = useMemo<CartValue>(
    () => ({
      items,
      count: items.reduce((a, i) => a + i.q, 0),
      add,
      change,
      clear: () => setItems([]),
      toast,
      cartOpen,
      openCart: () => setCartOpen(true),
      closeCart: () => setCartOpen(false),
    }),
    [items, add, change, toast, cartOpen],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart(): CartValue {
  const v = useContext(Ctx);
  if (!v) throw new Error("useCart must be used inside CartProvider");
  return v;
}
