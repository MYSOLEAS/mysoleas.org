type InitiativeCardProps = {
  name: string;
  area: string;
  problem: string;
  solution: string;
  impact: string;
};

export function InitiativeCard({ name, area, problem, solution, impact }: InitiativeCardProps) {
  return (
    <article className="rounded-lg border border-ink/10 bg-white p-6 shadow-soft">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-copper">{area}</p>
      <h3 className="mt-4 text-2xl font-semibold text-ink">{name}</h3>
      <div className="mt-6 grid gap-4 text-sm leading-7 text-ink/[0.68]">
        <p><strong className="text-ink">Probleme cible :</strong> {problem}</p>
        <p><strong className="text-ink">Solution construite :</strong> {solution}</p>
        <p><strong className="text-ink">Impact recherche :</strong> {impact}</p>
      </div>
    </article>
  );
}
