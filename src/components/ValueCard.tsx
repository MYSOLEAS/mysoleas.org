type ValueCardProps = {
  title: string;
  text: string;
};

export function ValueCard({ title, text }: ValueCardProps) {
  return (
    <article className="rounded-lg border border-ink/10 bg-white p-6">
      <h3 className="text-xl font-semibold text-ink">{title}</h3>
      <p className="mt-3 leading-7 text-ink/[0.68]">{text}</p>
    </article>
  );
}
