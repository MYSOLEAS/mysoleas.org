type PageIntroProps = {
  eyebrow: string;
  title: string;
  text: string;
};

export function PageIntro({ eyebrow, title, text }: PageIntroProps) {
  return (
    <section className="surface-line pt-36">
      <div className="container-shell pb-16 pt-10">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-copper">{eyebrow}</p>
        <h1 className="mt-5 max-w-4xl text-4xl font-semibold tracking-normal text-ink sm:text-6xl">
          {title}
        </h1>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-ink/70">{text}</p>
      </div>
    </section>
  );
}
