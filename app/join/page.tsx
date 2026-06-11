import type { Metadata } from "next";
import { CTASection } from "@/components/CTASection";
import { PageIntro } from "@/components/PageIntro";
import { SectionTitle } from "@/components/SectionTitle";
import { joinReasons, profiles } from "@/data/join";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Rejoindre l'aventure",
  description: "Rejoindre Mysoleas comme talent, partenaire, institution, investisseur, contributeur ou ambassadeur.",
};

export default function JoinPage() {
  return (
    <main>
      <PageIntro
        eyebrow="Rejoindre l'aventure"
        title="Construire avec Mysoleas, c'est rejoindre une mission encore jeune et deja panafricaine."
        text="Nous cherchons des personnes et organisations capables d'apporter de l'exigence, de la confiance et une vraie comprehension des besoins du terrain."
      />
      <section className="bg-ivory py-20">
        <div className="container-shell grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionTitle
            eyebrow="Pourquoi rejoindre"
            title="Une aventure pour celles et ceux qui veulent construire dans la duree."
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {joinReasons.map((reason) => (
              <div key={reason} className="rounded-lg bg-white p-6 shadow-soft">
                <p className="leading-7 text-ink/[0.72]">{reason}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-white py-20">
        <div className="container-shell">
          <SectionTitle eyebrow="Profils recherches" title="Talents, partenaires et contributeurs." />
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {profiles.map((profile) => (
              <div key={profile} className="rounded-lg border border-ink/10 p-5 text-ink/[0.72]">
                {profile}
              </div>
            ))}
          </div>
          <div className="mt-12 rounded-lg bg-forest p-8 text-ivory">
            <h2 className="text-3xl font-semibold">Offres et opportunites</h2>
            <p className="mt-4 max-w-3xl leading-8 text-ivory/[0.74]">
              Une section dediee aux offres d&apos;emploi pourra etre ajoutee ici. Pour l&apos;instant, les candidatures spontanees et propositions de collaboration sont bienvenues par email.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a className="focus-ring rounded-full bg-ivory px-5 py-3 text-sm font-semibold text-ink" href={`mailto:${siteConfig.careersEmail}`}>
                Ecrire a l&apos;equipe talents
              </a>
              <a className="focus-ring rounded-full border border-white/20 px-5 py-3 text-sm font-semibold" href={`mailto:${siteConfig.partnershipEmail}`}>
                Proposer un partenariat
              </a>
            </div>
          </div>
        </div>
      </section>
      <CTASection
        title="Vous avez une contribution precise en tete ?"
        text="Expliquez votre contexte, votre pays, votre proposition et le type de contribution souhaite."
        href="/contact"
        label="Contacter Mysoleas"
      />
    </main>
  );
}
