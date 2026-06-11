import Link from "next/link";
import Image from "next/image";

type HeroProps = {
  eyebrow?: string;
  title: string;
  text: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
};

export function Hero({
  eyebrow,
  title,
  text,
  primaryHref = "/join",
  primaryLabel = "Rejoindre l'aventure",
  secondaryHref = "/mission",
  secondaryLabel = "Comprendre la mission",
}: HeroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-ink pt-32 text-ivory sm:pt-36">
      <div className="absolute inset-0 -z-10">
        <Image
          src="/images/mysoleas-hero.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="h-full w-full object-cover opacity-[0.58]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/[0.82] to-ink/20" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ivory to-transparent" />
      </div>
      <div className="container-shell pb-24 pt-12 sm:pb-28 lg:pt-20">
        <div className="max-w-4xl">
          {eyebrow ? (
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-gold">{eyebrow}</p>
          ) : null}
          <h1 className="mt-5 text-5xl font-semibold tracking-normal sm:text-7xl lg:text-8xl">
            {title}
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-ivory/[0.78] sm:text-xl">
            {text}
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link
              href={primaryHref}
              className="focus-ring inline-flex justify-center rounded-full bg-copper px-6 py-3 text-sm font-semibold text-white transition hover:bg-clay"
            >
              {primaryLabel}
            </Link>
            <Link
              href={secondaryHref}
              className="focus-ring inline-flex justify-center rounded-full border border-white/[0.24] px-6 py-3 text-sm font-semibold text-ivory transition hover:border-white/60 hover:bg-white/10"
            >
              {secondaryLabel}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
