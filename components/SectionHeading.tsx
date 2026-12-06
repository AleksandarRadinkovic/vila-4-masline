type Props = {
  eyebrow: string;
  title: string;
  text?: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
  as?: "h1" | "h2";
};

export function SectionHeading({ eyebrow, title, text, align = "left", tone = "dark", as: Tag = "h2" }: Props) {
  const center = align === "center";
  return (
    <div data-reveal className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className={`eyebrow ${tone === "light" ? "text-gold-soft" : "text-gold-ink"}`}>{eyebrow}</p>
      <Tag className={`h-display mt-4 text-4xl md:text-5xl lg:text-[3.4rem] ${tone === "light" ? "text-cream" : "text-pine-800"}`}>
        {title}
      </Tag>
      {text && (
        <p className={`mt-5 text-base leading-relaxed md:text-lg ${tone === "light" ? "text-cream/75" : "text-ink-soft"}`}>
          {text}
        </p>
      )}
    </div>
  );
}
