import type { Metadata } from "next";
import { CountryPresenceCard } from "@/components/CountryPresenceCard";
import { CTASection } from "@/components/CTASection";
import { PageIntro } from "@/components/PageIntro";
import { SectionTitle } from "@/components/SectionTitle";
import { countries } from "@/data/countries";

export const metadata: Metadata = {
  title: "Pays et presence",
  description: "Presence institutionnelle de Mysoleas au Cameroun, au Togo et au Senegal.",
};

export default function CountriesPage() {
  return (
    <main>
      <PageIntro
        eyebrow="Pays et presence"
        title="Une organisation nee au Cameroun, etendue au Togo et au Senegal."
        text="La structure est volontairement extensible : de nouveaux pays pourront etre ajoutes lorsque la presence institutionnelle ou communautaire sera confirmee."
      />
      <section className="bg-ivory py-20">
        <div className="container-shell">
          <SectionTitle eyebrow="Presence actuelle" title="Trois bases pour une trajectoire panafricaine." />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {countries.map((country) => (
              <CountryPresenceCard key={country.country} {...country} />
            ))}
          </div>
        </div>
      </section>
      <CTASection
        title="Representer ou connecter Mysoleas dans votre pays."
        text="Partenaires pays, institutions, communautes tech et ambassadeurs peuvent contribuer a structurer les prochaines etapes."
        href="/join"
        label="Devenir partenaire pays"
      />
    </main>
  );
}
