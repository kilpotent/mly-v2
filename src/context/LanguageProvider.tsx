import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import { translations } from "../data/translations";
import { LanguageContext, type LanguageContextValue } from "./language";
import type { Lang } from "../types";

function readStoredLang(): Lang {
  try {
    const stored = localStorage.getItem("lang");
    return stored === "gr" || stored === "en" ? stored : "en";
  } catch {
    return "en";
  }
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(readStoredLang);

  useEffect(() => {
    try {
      localStorage.setItem("lang", lang);
    } catch {
      /* storage unavailable (private mode etc.) — language just won't persist */
    }
    document.documentElement.lang = lang === "gr" ? "el" : "en";
  }, [lang]);

  const t = useCallback<LanguageContextValue["t"]>(
    (key, vars) => {
      let text = translations[lang]?.[key] ?? translations.en[key] ?? key;
      if (vars) {
        for (const [name, value] of Object.entries(vars)) {
          text = text.replaceAll(`{${name}}`, String(value));
        }
      }
      return text;
    },
    [lang],
  );

  const value = useMemo(() => ({ lang, setLang, t }), [lang, t]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
