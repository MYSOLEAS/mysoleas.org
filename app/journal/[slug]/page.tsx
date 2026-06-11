import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageIntro } from "@/components/PageIntro";
import { getJournalPost, getJournalPosts, markdownToHtml } from "@/lib/journal";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getJournalPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getJournalPost(slug);

  if (!post) {
    return {};
  }

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.date,
    },
  };
}

export default async function JournalPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getJournalPost(slug);

  if (!post) {
    notFound();
  }

  return (
    <main>
      <PageIntro
        eyebrow={`${new Intl.DateTimeFormat("fr-FR", { dateStyle: "long" }).format(new Date(post.date))} / ${post.readingTime}`}
        title={post.title}
        text={post.excerpt}
      />
      <article className="bg-ivory py-20">
        <div className="container-shell">
          <div
            className="prose-page mx-auto max-w-3xl"
            dangerouslySetInnerHTML={{ __html: markdownToHtml(post.content) }}
          />
        </div>
      </article>
    </main>
  );
}
