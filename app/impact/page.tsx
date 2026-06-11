import type { Metadata } from "next";
import { CTASection } from "@/components/CTASection";
import { PageIntro } from "@/components/PageIntro";
import { SectionTitle } from "@/components/SectionTitle";
import { editableImpactSlots, impactAudiences } from "@/data/impact";

export const metadata: Metadata = {
  title: "Impact",
  description: "L'impact attendu de Mysoleas pour les marchands, developpeurs, PME, communautes, institutions et utilisateurs.",
};

export default function ImpactPage() {
  return (
    <main>
      <PageIntro
        eyebrow="Impact"
        title="Mesurer l'impact par la capacite des autres a construire, vendre, payer et gerer mieux."
        text="Mysoleas veut produire un impact concret sur les acteurs qui font vivre l'economie numerique et financiere au quotidien."
      />
      <section className="bg-ivory py-20">
        <div className="container-shell">
          <SectionTitle eyebrow="Publics servis" title="L'impact attendu depend des usages reels." />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {impactAudiences.map((audience) => (
              <article key={audience.title} className="rounded-lg bg-white p-6 shadow-soft">
                <h2 className="text-2xl font-semibold text-ink">{audience.title}</h2>
                <p className="mt-4 leading-7 text-ink/[0.68]">{audience.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-white py-20">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionTitle
            eyebrow="A completer"
            title="Des zones prevues pour les futurs chiffres, temoignages et cas d'etude."
            text="Aucun chiffre precis n'est invente. Les donnees d'impact doivent etre ajoutees lorsqu'elles sont verifiees et validables."
          />
          <div className="grid gap-4">
            {editableImpactSlots.map((slot) => (
              <div key={slot} className="rounded-lg border border-dashed border-ink/20 bg-ivory p-5 text-ink/70">
                {slot}
              </div>
            ))}
          </div>
        </div>
      </section>
      <CTASection
        title="Aider Mysoleas a documenter l'impact."
        text="Chercheurs, partenaires terrain, institutions et communautes peuvent contribuer a produire des donnees utiles et responsables."
        href="/contact"
        label="Proposer une collaboration"
      />
    </main>
  );
}
