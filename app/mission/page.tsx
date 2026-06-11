import type { Metadata } from "next";
import { CTASection } from "@/components/CTASection";
import { PageIntro } from "@/components/PageIntro";
import { SectionTitle } from "@/components/SectionTitle";
import { ValueCard } from "@/components/ValueCard";
import { values } from "@/data/values";

export const metadata: Metadata = {
  title: "Mission et vision",
  description: "La mission, la vision et les valeurs de Mysoleas pour un ecosysteme financier et numerique robuste.",
};

export default function MissionPage() {
  return (
    <main>
      <PageIntro
        eyebrow="Mission et vision"
        title="Ameliorer les conditions de paiement, l'autonomie financiere et l'acces aux outils numeriques."
        text="Mysoleas construit des infrastructures et des initiatives capables de soutenir des usages reels, des communautes ambitieuses et des economies plus autonomes."
      />
      <section className="bg-ivory py-20">
        <div className="container-shell grid gap-6 md:grid-cols-2">
          <article className="rounded-lg bg-white p-8 shadow-soft">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-copper">Mission</p>
            <h2 className="mt-4 text-3xl font-semibold text-ink">Rendre l&apos;autonomie plus praticable.</h2>
            <p className="mt-5 leading-8 text-ink/70">
              Mysoleas travaille a ameliorer les conditions de paiement, l&apos;autonomie financiere et l&apos;acces aux outils numeriques pour les personnes, marchands, PME, developpeurs et institutions.
            </p>
          </article>
          <article className="rounded-lg bg-forest p-8 text-ivory shadow-soft">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gold">Vision</p>
            <h2 className="mt-4 text-3xl font-semibold">Un ecosysteme robuste et accessible.</h2>
            <p className="mt-5 leading-8 text-ivory/[0.74]">
              La vision est de construire un ecosysteme financier et numerique interoperable, fiable et assez ouvert pour grandir depuis l&apos;Afrique vers le monde.
            </p>
          </article>
        </div>
      </section>
      <section className="bg-white py-20">
        <div className="container-shell">
          <SectionTitle eyebrow="Valeurs" title="Les principes qui orientent la construction." />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {values.map((value) => (
              <ValueCard key={value.title} {...value} />
            ))}
          </div>
        </div>
      </section>
      <CTASection
        title="Transformer une mission en coalition."
        text="La vision Mysoleas demande des talents techniques, des partenaires pays, des institutions et des communautes capables de construire dans la duree."
        href="/join"
        label="Participer"
      />
    </main>
  );
}
