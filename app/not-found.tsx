import Link from "next/link";

export default function NotFound() {
  return (
    <main className="surface-line min-h-[72vh] pt-28">
      <section className="container-shell flex min-h-[54vh] flex-col items-start justify-center">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-copper">404</p>
        <h1 className="mt-5 max-w-2xl text-4xl font-semibold tracking-normal text-ink sm:text-6xl">
          Cette page n&apos;est pas encore sur notre trajectoire.
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-8 text-ink/70">
          Revenez vers l&apos;accueil pour retrouver l&apos;histoire, la mission et les chemins pour rejoindre Mysoleas.
        </p>
        <Link
          href="/"
          className="focus-ring mt-10 inline-flex rounded-full bg-ink px-6 py-3 text-sm font-semibold text-ivory transition hover:bg-forest"
        >
          Retour a l&apos;accueil
        </Link>
      </section>
    </main>
  );
}
