import type { Metadata } from "next";
import { BlogCard } from "@/components/BlogCard";
import { PageIntro } from "@/components/PageIntro";
import { getJournalPosts } from "@/lib/journal";

export const metadata: Metadata = {
  title: "Journal",
  description: "Articles, notes et reflexions de Mysoleas sur l'infrastructure financiere et numerique africaine.",
};

export default function JournalPage() {
  const posts = getJournalPosts();

  return (
    <main>
      <PageIntro
        eyebrow="Journal"
        title="Comprendre la mission, documenter la trajectoire, partager les apprentissages."
        text="Le journal rassemble les textes longs de Mysoleas. Les articles sont stockes en Markdown pour etre modifies facilement."
      />
      <section className="bg-ivory py-20">
        <div className="container-shell grid gap-5 md:grid-cols-3">
          {posts.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      </section>
    </main>
  );
}
