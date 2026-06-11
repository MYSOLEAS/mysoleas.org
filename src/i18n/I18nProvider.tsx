"use client";

import { usePathname } from "next/navigation";
import { createContext, type ReactNode, useContext, useEffect, useMemo, useState } from "react";
import { defaultLocale, phraseTranslations, supportedLocales, type Locale } from "./translations";

type I18nContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
};

const localeStorageKey = "mysoleas.locale";
const originalTextByNode = new WeakMap<Text, string>();

const I18nContext = createContext<I18nContextValue>({
  locale: defaultLocale,
  setLocale: () => undefined,
});

function isSupportedLocale(locale: string | null): locale is Locale {
  return supportedLocales.includes(locale as Locale);
}

function detectBrowserLocale(): Locale {
  const languages = navigator.languages?.length ? navigator.languages : [navigator.language];

  for (const language of languages) {
    const candidate = language.toLowerCase().split("-")[0];

    if (supportedLocales.includes(candidate as Locale)) {
      return candidate as Locale;
    }
  }

  return defaultLocale;
}

function getInitialLocale(): Locale {
  const savedLocale = readSavedLocale();

  if (isSupportedLocale(savedLocale)) {
    return savedLocale;
  }

  return detectBrowserLocale();
}

function readSavedLocale() {
  try {
    return window.localStorage?.getItem(localeStorageKey) ?? null;
  } catch {
    return null;
  }
}

function saveLocale(locale: Locale) {
  try {
    window.localStorage?.setItem(localeStorageKey, locale);
  } catch {
    // Some embedded browsers can disable storage; language switching still works for the current session.
  }
}

function translateVisibleText(locale: Locale) {
  const dictionary = phraseTranslations[locale];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const parent = node.parentElement;

      if (
        !parent ||
        ["SCRIPT", "STYLE", "NOSCRIPT"].includes(parent.tagName) ||
        parent.closest("[data-i18n-skip='true']")
      ) {
        return NodeFilter.FILTER_REJECT;
      }

      return node.nodeValue?.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
    },
  });

  const nodes: Text[] = [];
  let current = walker.nextNode();

  while (current) {
    nodes.push(current as Text);
    current = walker.nextNode();
  }

  for (const node of nodes) {
    const rawValue = node.nodeValue ?? "";
    const trimmed = rawValue.trim();
    const original = originalTextByNode.get(node) ?? trimmed;
    originalTextByNode.set(node, original);
    const translated = dictionary[original];

    if (!translated) {
      continue;
    }

    const prefix = rawValue.match(/^\s*/)?.[0] ?? "";
    const suffix = rawValue.match(/\s*$/)?.[0] ?? "";
    node.nodeValue = `${prefix}${translated}${suffix}`;
  }
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [locale, setLocale] = useState<Locale>(defaultLocale);
  const [hasInitializedLocale, setHasInitializedLocale] = useState(false);

  useEffect(() => {
    const initialLocale = getInitialLocale();
    setLocale(initialLocale);
    setHasInitializedLocale(true);
    document.documentElement.lang = initialLocale;
  }, []);

  useEffect(() => {
    if (!hasInitializedLocale) {
      return;
    }

    saveLocale(locale);
    translateVisibleText(locale);
    document.documentElement.lang = locale;
  }, [hasInitializedLocale, locale, pathname]);

  const value = useMemo(() => ({ locale, setLocale }), [locale]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useLocale() {
  return useContext(I18nContext).locale;
}

export function useSetLocale() {
  return useContext(I18nContext).setLocale;
}

export function useLocalizedRecord<T extends string>(record: Record<Locale, T>) {
  const locale = useLocale();
  return record[locale] ?? record[defaultLocale];
}
