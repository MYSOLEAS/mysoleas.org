import type { Metadata } from "next";
import { CTASection } from "@/components/CTASection";
import { PageIntro } from "@/components/PageIntro";
import { SectionTitle } from "@/components/SectionTitle";
import { Timeline } from "@/components/Timeline";
import { timeline } from "@/data/timeline";

export const metadata: Metadata = {
  title: "Notre histoire",
  description: "L'histoire de Mysoleas, fondee au Cameroun en 2021 et engagee dans une trajectoire panafricaine.",
};

export default function HistoryPage() {
  return (
    <main>
      <PageIntro
        eyebrow="Notre histoire"
        title="Nee au Cameroun pour repondre a des problemes concrets d'autonomie financiere."
        text="Mysoleas est nee en 2021 avec une conviction simple : les outils numeriques et financiers doivent mieux servir les personnes, les marchands et les entreprises qui construisent l'economie reelle."
      />
      <section className="bg-ivory py-20">
        <div className="container-shell grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <SectionTitle
            eyebrow="Origine"
            title="Pourquoi Mysoleas est nee"
            text="Sur le terrain, plusieurs limites reviennent souvent : paiements fragmentes, difficultes d'acces a des outils financiers fiables, manque d'infrastructures numeriques adaptees aux usages locaux et parcours utilisateurs trop complexes."
          />
          <div className="prose-page">
            <p>
              L&apos;organisation s&apos;est construite autour d&apos;une reponse progressive : developper des briques utiles, fiables et capables de se connecter entre elles. Cette approche evite de reduire Mysoleas a un produit unique. Elle place l&apos;ecosysteme, les usages et la confiance au centre.
            </p>
            <p>
              Depuis le Cameroun, Mysoleas avance vers une presence panafricaine. L&apos;organisation est aujourd&apos;hui egalement enregistree au Togo et au Senegal, avec l&apos;ambition d&apos;etendre ses collaborations pays par pays, selon les besoins et les partenariats pertinents.
            </p>
          </div>
        </div>
      </section>
      <section className="bg-white py-20">
        <div className="container-shell">
          <SectionTitle eyebrow="Evolution" title="Les jalons d'une organisation en construction." />
          <div className="mt-10">
            <Timeline items={timeline} />
          </div>
        </div>
      </section>
      <CTASection
        title="L'histoire reste ouverte."
        text="Chaque nouvelle collaboration peut devenir une brique de plus dans l'ecosysteme Mysoleas."
        href="/join"
        label="Rejoindre la trajectoire"
      />
    </main>
  );
}
