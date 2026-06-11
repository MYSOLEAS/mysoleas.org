type TimelineItem = {
  year: string;
  title: string;
  text: string;
};

export function Timeline({ items }: { items: TimelineItem[] }) {
  return (
    <div className="grid gap-4">
      {items.map((item) => (
        <article key={`${item.year}-${item.title}`} className="grid gap-5 border-l-2 border-copper/50 bg-white/[0.72] p-6 shadow-soft sm:grid-cols-[10rem_1fr]">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-copper">{item.year}</p>
          <div>
            <h3 className="text-2xl font-semibold text-ink">{item.title}</h3>
            <p className="mt-3 leading-7 text-ink/[0.68]">{item.text}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
