import Link from "next/link";
import { BlogCard } from "@/components/BlogCard";
import { CTASection } from "@/components/CTASection";
import { Hero } from "@/components/Hero";
import { InitiativeCard } from "@/components/InitiativeCard";
import { SectionTitle } from "@/components/SectionTitle";
import { ValueCard } from "@/components/ValueCard";
import { initiatives } from "@/data/initiatives";
import { timeline } from "@/data/timeline";
import { values } from "@/data/values";
import { getJournalPosts } from "@/lib/journal";

const milestones = [
  { value: "2021", label: "Fondation au Cameroun" },
  { value: "3", label: "Pays de presence ou d'enregistrement" },
  { value: "4+", label: "Initiatives d'ecosysteme en construction" },
];

export default function Home() {
  const posts = getJournalPosts().slice(0, 3);

  return (
    <main>
      <Hero
        eyebrow="Institution / Communaute / Impact"
        title="Building financial autonomy from Africa to the world"
        text="Mysoleas est une organisation nee au Cameroun pour construire un ecosysteme robuste autour du paiement, du commerce digital, de la gestion, de la notification et des outils numeriques utiles."
      />

      <section className="bg-ivory py-20">
        <div className="container-shell grid gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-start">
          <div>
            <SectionTitle
              eyebrow="Pourquoi mysoleas.org"
              title="Le site de l'histoire, de la mission et de la communaute Mysoleas."
              text="mysoleas.org presente l'organisation, sa trajectoire et ses ambitions. Il ne remplace pas mysoleas.com, le domaine commercial dedie aux produits et services."
            />
            <div className="mt-8 flex flex-wrap gap-3">
              <Link className="focus-ring rounded-full bg-ink px-5 py-3 text-sm font-semibold text-ivory" href="/history">
                Notre histoire
              </Link>
              <Link className="focus-ring rounded-full border border-ink/[0.16] px-5 py-3 text-sm font-semibold text-ink" href="/achievements">
                Voir les realisations
              </Link>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
            {milestones.map((item) => (
              <div key={item.label} className="rounded-lg bg-white p-6 shadow-soft">
                <p className="text-4xl font-semibold text-forest">{item.value}</p>
                <p className="mt-2 text-sm leading-6 text-ink/[0.64]">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="container-shell">
          <SectionTitle
            eyebrow="Mission et vision"
            title="Construire des infrastructures qui augmentent l'autonomie."
            text="La mission de Mysoleas est d'ameliorer les conditions de paiement, l'autonomie financiere et l'acces aux outils numeriques. Sa vision est celle d'un ecosysteme financier et numerique robuste, interoperable et accessible."
          />
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {values.slice(0, 3).map((value) => (
              <ValueCard key={value.title} {...value} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ivory py-20">
        <div className="container-shell">
          <SectionTitle
            eyebrow="Preuves d'execution"
            title="Des initiatives qui montrent la direction de l'ecosysteme."
            text="SoleasPay, MyShup, Immoleas et Notifyer sont presentes ici comme des realisations et initiatives structurantes, non comme une page commerciale."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {initiatives.map((initiative) => (
              <InitiativeCard key={initiative.name} {...initiative} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="container-shell">
          <SectionTitle eyebrow="Jalons" title="Une trajectoire africaine, progressive et assumee." />
          <div className="mt-10 grid gap-4 md:grid-cols-4">
            {timeline.map((item) => (
              <article key={item.title} className="rounded-lg border border-ink/10 p-5">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-copper">{item.year}</p>
                <h3 className="mt-3 text-xl font-semibold text-ink">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-ink/[0.64]">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ivory py-20">
        <div className="container-shell">
          <SectionTitle eyebrow="Journal" title="Notes, vision et apprentissages." />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {posts.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Rejoindre une aventure institutionnelle, technique et humaine."
        text="Mysoleas cherche des talents, partenaires, institutions, chercheurs, investisseurs, contributeurs et ambassadeurs qui veulent batir avec exigence et impact."
        href="/join"
        label="Voir comment contribuer"
      />
    </main>
  );
}
