import fs from "node:fs";
import path from "node:path";

export type JournalPost = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  readingTime: string;
  content: string;
};

const journalDirectory = path.join(process.cwd(), "content", "journal");

function parseFrontmatter(source: string) {
  const match = source.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);

  if (!match) {
    return { metadata: {}, content: source };
  }

  const metadata = match[1].split("\n").reduce<Record<string, string>>((acc, line) => {
    const separatorIndex = line.indexOf(":");

    if (separatorIndex === -1) {
      return acc;
    }

    const key = line.slice(0, separatorIndex).trim();
    const value = line.slice(separatorIndex + 1).trim().replace(/^"|"$/g, "");
    acc[key] = value;
    return acc;
  }, {});

  return { metadata, content: match[2].trim() };
}

export function markdownToHtml(markdown: string) {
  const lines = markdown.split("\n");
  const html: string[] = [];
  let listOpen = false;

  for (const rawLine of lines) {
    const line = rawLine.trim();

    if (!line) {
      if (listOpen) {
        html.push("</ul>");
        listOpen = false;
      }
      continue;
    }

    if (line.startsWith("## ")) {
      if (listOpen) {
        html.push("</ul>");
        listOpen = false;
      }
      html.push(`<h2>${line.slice(3)}</h2>`);
      continue;
    }

    if (line.startsWith("### ")) {
      if (listOpen) {
        html.push("</ul>");
        listOpen = false;
      }
      html.push(`<h3>${line.slice(4)}</h3>`);
      continue;
    }

    if (line.startsWith("- ")) {
      if (!listOpen) {
        html.push("<ul>");
        listOpen = true;
      }
      html.push(`<li>${line.slice(2)}</li>`);
      continue;
    }

    if (line.startsWith("> ")) {
      if (listOpen) {
        html.push("</ul>");
        listOpen = false;
      }
      html.push(`<blockquote>${line.slice(2)}</blockquote>`);
      continue;
    }

    if (listOpen) {
      html.push("</ul>");
      listOpen = false;
    }
    html.push(`<p>${line}</p>`);
  }

  if (listOpen) {
    html.push("</ul>");
  }

  return html.join("\n");
}

export function getJournalPosts(): JournalPost[] {
  if (!fs.existsSync(journalDirectory)) {
    return [];
  }

  return fs
    .readdirSync(journalDirectory)
    .filter((file) => file.endsWith(".md"))
    .map((file) => {
      const slug = file.replace(/\.md$/, "");
      const source = fs.readFileSync(path.join(journalDirectory, file), "utf8");
      const { metadata, content } = parseFrontmatter(source);
      const words = content.split(/\s+/).filter(Boolean).length;

      return {
        slug,
        title: metadata.title ?? slug,
        date: metadata.date ?? new Date().toISOString(),
        excerpt: metadata.excerpt ?? "",
        readingTime: metadata.readingTime ?? `${Math.max(1, Math.ceil(words / 220))} min`,
        content,
      };
    })
    .sort((a, b) => Number(new Date(b.date)) - Number(new Date(a.date)));
}

export function getJournalPost(slug: string) {
  return getJournalPosts().find((post) => post.slug === slug);
}
