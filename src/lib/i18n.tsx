import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import HI from "../data/hi";

export type Lang = "hi" | "en";

/** Translate an English string. Handles the few sentences that contain a name. */
export function translate(en: string, lang: Lang): string {
  if (lang === "en") return en;
  const key = en.trim();
  if (!key) return en;
  if (HI[key]) return en.replace(key, () => HI[key]);
  let m: RegExpMatchArray | null;
  if ((m = key.match(/^Gift for (.*?): (.*)$/))) {
    return `${m[1] === "someone special" ? "किसी खास" : m[1]} के लिए तोहफ़ा: ${HI[m[2]] || m[2]}`;
  }
  if ((m = key.match(/^Dear (.*),$/))) return `प्रिय ${m[1] === "Priya" ? "प्रिया" : m[1]},`;
  if ((m = key.match(/^from (.*)$/))) return `— ${m[1] === "you" ? "आपकी ओर से" : m[1]}`;
  if ((m = key.match(/^including (.*) gift wrap and tag$/))) return `${m[1]} पैकिंग और टैग सहित`;
  return en;
}

interface LangValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (en: string) => string;
}

const Ctx = createContext<LangValue | null>(null);

function initialLang(): Lang {
  try {
    return localStorage.getItem("gr-lang") === "en" ? "en" : "hi";
  } catch {
    return "hi";
  }
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem("gr-lang", l);
    } catch {
      /* private mode: ignore */
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const value = useMemo<LangValue>(() => ({ lang, setLang, t: (en) => translate(en, lang) }), [lang, setLang]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useLang(): LangValue {
  const v = useContext(Ctx);
  if (!v) throw new Error("useLang must be used inside LangProvider");
  return v;
}
