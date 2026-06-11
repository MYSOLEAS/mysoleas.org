import Link from "next/link";
import type { JournalPost } from "@/lib/journal";

export function BlogCard({ post }: { post: JournalPost }) {
  return (
    <article className="rounded-lg border border-ink/10 bg-white p-6 shadow-soft">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-copper">
        {new Intl.DateTimeFormat("fr-FR", { dateStyle: "medium" }).format(new Date(post.date))} / {post.readingTime}
      </p>
      <h2 className="mt-4 text-2xl font-semibold text-ink">
        <Link className="focus-ring rounded hover:text-leaf" href={`/journal/${post.slug}`}>
          {post.title}
        </Link>
      </h2>
      <p className="mt-4 leading-7 text-ink/[0.68]">{post.excerpt}</p>
      <Link className="focus-ring mt-6 inline-flex rounded-full text-sm font-semibold text-leaf hover:text-forest" href={`/journal/${post.slug}`}>
        Lire l&apos;article
      </Link>
    </article>
  );
}
