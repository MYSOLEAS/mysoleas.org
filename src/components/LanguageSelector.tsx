"use client";

import { languageOptions, uiTranslations } from "@/i18n/translations";
import { useLocale, useLocalizedRecord, useSetLocale } from "@/i18n/I18nProvider";

export function LanguageSelector() {
  const locale = useLocale();
  const setLocale = useSetLocale();
  const languageLabel = useLocalizedRecord(uiTranslations.language);
  const selectorLabel = useLocalizedRecord(uiTranslations.languageSelector);

  return (
    <div>
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gold">{languageLabel}</p>
      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label={selectorLabel}>
        {languageOptions.map((option) => {
          const isActive = option.locale === locale;

          return (
            <button
              key={option.locale}
              type="button"
              aria-pressed={isActive}
              onClick={() => setLocale(option.locale)}
              className={`focus-ring rounded-full border px-3 py-2 text-xs font-semibold transition ${
                isActive
                  ? "border-gold bg-gold text-ink"
                  : "border-ivory/20 text-ivory/72 hover:border-ivory/50 hover:text-ivory"
              }`}
            >
              <span className="sm:hidden">{option.shortLabel}</span>
              <span className="hidden sm:inline">{option.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
