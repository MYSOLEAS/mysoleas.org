type SectionTitleProps = {
  eyebrow?: string;
  title: string;
  text?: string;
  align?: "left" | "center";
};

export function SectionTitle({ eyebrow, title, text, align = "left" }: SectionTitleProps) {
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      {eyebrow ? (
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-copper">{eyebrow}</p>
      ) : null}
      <h2 className="mt-4 text-3xl font-semibold tracking-normal text-ink sm:text-5xl">{title}</h2>
      {text ? <p className="mt-5 text-lg leading-8 text-ink/[0.68]">{text}</p> : null}
    </div>
  );
}
