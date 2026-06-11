"use client";

import Link from "next/link";
import { LanguageSelector } from "@/components/LanguageSelector";
import { navLinks } from "@/data/navigation";
import { siteConfig } from "@/data/site";
import { useLocale, useLocalizedRecord } from "@/i18n/I18nProvider";
import { navLabelKeys, uiTranslations } from "@/i18n/translations";

export function Footer() {
  const locale = useLocale();
  const footerDescription = useLocalizedRecord(uiTranslations.footerDescription);
  const goToCommercial = useLocalizedRecord(uiTranslations.goToCommercial);
  const explore = useLocalizedRecord(uiTranslations.explore);
  const contact = useLocalizedRecord(uiTranslations.contact);
  const rights = useLocalizedRecord(uiTranslations.rights);
  const domainClarification = useLocalizedRecord(uiTranslations.domainClarification);

  return (
    <footer data-i18n-skip="true" className="bg-ink text-ivory">
      <div className="container-shell grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr_0.8fr]">
        <div>
          <p className="text-xl font-semibold">Mysoleas.org</p>
          <p className="mt-4 max-w-md text-sm leading-7 text-ivory/[0.68]">
            {footerDescription}
          </p>
          <Link
            href={siteConfig.commercialUrl}
            className="focus-ring mt-5 inline-flex rounded-full border border-ivory/20 px-4 py-2 text-sm text-ivory/[0.84] transition hover:border-ivory/50"
          >
            {goToCommercial}
          </Link>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gold">{explore}</p>
          <div className="mt-4 grid gap-2">
            {navLinks.slice(0, 6).map((link) => (
              <Link key={link.href} href={link.href} className="focus-ring rounded py-1 text-sm text-ivory/70 hover:text-ivory">
                {navLabelKeys[link.labelKey][locale]}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gold">{contact}</p>
          <div className="mt-4 grid gap-2 text-sm text-ivory/70">
            <a className="focus-ring rounded py-1 hover:text-ivory" href={`mailto:${siteConfig.contactEmail}`}>
              {siteConfig.contactEmail}
            </a>
            {siteConfig.socialLinks.map((link) => (
              <a key={link.href} className="focus-ring rounded py-1 hover:text-ivory" href={link.href}>
                {link.label}
              </a>
            ))}
          </div>
        </div>
        <LanguageSelector />
      </div>
      <div className="border-t border-white/10">
        <div className="container-shell flex flex-col gap-2 py-5 text-xs text-ivory/[0.48] sm:flex-row sm:items-center sm:justify-between">
          <p>(c) {new Date().getFullYear()} Mysoleas. {rights}</p>
          <p>{domainClarification}</p>
        </div>
      </div>
    </footer>
  );
}
