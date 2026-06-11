import type { Metadata } from "next";
import { CTASection } from "@/components/CTASection";
import { InitiativeCard } from "@/components/InitiativeCard";
import { PageIntro } from "@/components/PageIntro";
import { SectionTitle } from "@/components/SectionTitle";
import { initiatives } from "@/data/initiatives";

export const metadata: Metadata = {
  title: "Realisations",
  description: "Les initiatives de l'ecosysteme Mysoleas presentees comme preuves d'execution.",
};

export default function AchievementsPage() {
  return (
    <main>
      <PageIntro
        eyebrow="Realisations"
        title="Des initiatives construites pour prouver, apprendre et structurer l'ecosysteme."
        text="Cette page ne presente pas une vitrine commerciale. Elle explique les problemes cibles, les solutions construites et l'impact recherche par les initiatives Mysoleas."
      />
      <section className="bg-ivory py-20">
        <div className="container-shell">
          <SectionTitle
            eyebrow="Initiatives"
            title="Paiement, commerce, gestion et notification comme briques d'un meme ecosysteme."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {initiatives.map((initiative) => (
              <InitiativeCard key={initiative.name} {...initiative} />
            ))}
          </div>
        </div>
      </section>
      <CTASection
        title="Vous travaillez sur un enjeu proche ?"
        text="Mysoleas est ouverte aux collaborations institutionnelles, techniques et communautaires qui renforcent ces briques d'ecosysteme."
        href="/contact"
        label="Nous contacter"
      />
    </main>
  );
}
