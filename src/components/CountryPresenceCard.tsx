type CountryPresenceCardProps = {
  country: string;
  role: string;
  status: string;
  text: string;
};

export function CountryPresenceCard({ country, role, status, text }: CountryPresenceCardProps) {
  return (
    <article className="rounded-lg border border-ink/10 bg-white p-6 shadow-soft">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-copper">{role}</p>
      <h3 className="mt-4 text-3xl font-semibold text-ink">{country}</h3>
      <p className="mt-2 text-sm font-semibold text-leaf">{status}</p>
      <p className="mt-5 leading-7 text-ink/[0.68]">{text}</p>
    </article>
  );
}
