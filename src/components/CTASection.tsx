import Link from "next/link";

type CTASectionProps = {
  title: string;
  text: string;
  href: string;
  label: string;
};

export function CTASection({ title, text, href, label }: CTASectionProps) {
  return (
    <section className="bg-forest py-20 text-ivory">
      <div className="container-shell flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gold">Prochaine etape</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-normal sm:text-5xl">{title}</h2>
          <p className="mt-5 text-lg leading-8 text-ivory/[0.72]">{text}</p>
        </div>
        <Link
          href={href}
          className="focus-ring inline-flex shrink-0 justify-center rounded-full bg-ivory px-6 py-3 text-sm font-semibold text-ink transition hover:bg-white"
        >
          {label}
        </Link>
      </div>
    </section>
  );
}
