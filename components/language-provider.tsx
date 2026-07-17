"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { Lang } from "@/data/portfolio";

type LanguageContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>("pt");

  useEffect(() => {
    const stored = window.localStorage.getItem("portfolio-language");
    if (stored === "pt" || stored === "en") setLang(stored);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
    window.localStorage.setItem("portfolio-language", lang);
  }, [lang]);

  const value = useMemo(
    () => ({
      lang,
      setLang,
      toggleLang: () => setLang((current) => (current === "pt" ? "en" : "pt")),
    }),
    [lang],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used within LanguageProvider");
  return context;
}

export function LanguageToggle() {
  const { lang, setLang } = useLanguage();

  return (
    <div className="language-toggle" role="group" aria-label="Language">
      {(["pt", "en"] as const).map((item) => (
        <button
          key={item}
          type="button"
          className={lang === item ? "active" : ""}
          onClick={() => setLang(item)}
          aria-pressed={lang === item}
        >
          {item.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
