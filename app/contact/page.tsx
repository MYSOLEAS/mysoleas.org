import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { SectionTitle } from "@/components/SectionTitle";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contacter Mysoleas.org pour les partenariats, talents, institutions, communaute et demandes institutionnelles.",
};

export default function ContactPage() {
  return (
    <main>
      <PageIntro
        eyebrow="Contact"
        title="Parlons mission, partenariats, talents et impact."
        text="Pour les demandes commerciales liees aux produits ou services, merci de vous orienter vers mysoleas.com afin de garder mysoleas.org dedie a l'organisation et a sa communaute."
      />
      <section className="bg-ivory py-20">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionTitle
            eyebrow="Ecrire"
            title="Choisissez le bon point d'entree."
            text="Un formulaire dynamique pourra etre ajoute plus tard via un service de formulaire ou un CMS headless. Pour l'instant, les CTA email restent simples, fiables et faciles a maintenir."
          />
          <div className="grid gap-4">
            <a className="focus-ring rounded-lg bg-white p-6 shadow-soft transition hover:-translate-y-0.5" href={`mailto:${siteConfig.contactEmail}`}>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-copper">General</p>
              <p className="mt-3 text-2xl font-semibold text-ink">{siteConfig.contactEmail}</p>
            </a>
            <a className="focus-ring rounded-lg bg-white p-6 shadow-soft transition hover:-translate-y-0.5" href={`mailto:${siteConfig.partnershipEmail}`}>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-copper">Partenariats</p>
              <p className="mt-3 text-2xl font-semibold text-ink">{siteConfig.partnershipEmail}</p>
            </a>
            <a className="focus-ring rounded-lg bg-white p-6 shadow-soft transition hover:-translate-y-0.5" href={`mailto:${siteConfig.careersEmail}`}>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-copper">Talents</p>
              <p className="mt-3 text-2xl font-semibold text-ink">{siteConfig.careersEmail}</p>
            </a>
          </div>
        </div>
      </section>
      <section className="bg-white py-20">
        <div className="container-shell grid gap-5 md:grid-cols-2">
          <div className="rounded-lg border border-ink/10 p-6">
            <h2 className="text-2xl font-semibold text-ink">Demandes produits et services</h2>
            <p className="mt-4 leading-7 text-ink/[0.68]">
              Pour decouvrir ou utiliser les offres commerciales Mysoleas, le bon point d&apos;entree est le domaine mysoleas.com.
            </p>
            <a className="focus-ring mt-6 inline-flex rounded-full bg-ink px-5 py-3 text-sm font-semibold text-ivory" href={siteConfig.commercialUrl}>
              Aller vers mysoleas.com
            </a>
          </div>
          <div className="rounded-lg border border-ink/10 p-6">
            <h2 className="text-2xl font-semibold text-ink">Reseaux sociaux</h2>
            <div className="mt-4 flex flex-wrap gap-3">
              {siteConfig.socialLinks.map((link) => (
                <a key={link.href} className="focus-ring rounded-full border border-ink/[0.16] px-4 py-2 text-sm font-semibold text-ink" href={link.href}>
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
