import Reveal from "@/components/Reveal";

type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  light?: boolean;
};

export default function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  light = false,
}: SectionHeaderProps) {
  return (
    <Reveal
      className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}
    >
      <div
        className={`mb-5 flex items-center gap-4 ${
          align === "center" ? "justify-center" : ""
        }`}
      >
        <span className="gold-line" />
        <p
          className={`text-sm font-semibold uppercase tracking-[0.24em] ${
            light ? "text-gold-soft" : "text-gold"
          }`}
        >
          {eyebrow}
        </p>
      </div>
      <h2
        className={`font-heading text-3xl font-semibold leading-tight text-balance md:text-5xl ${
          light ? "text-white" : "text-text-dark"
        }`}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={`mt-5 text-base leading-8 md:text-lg ${
            light ? "text-white/70" : "text-text-muted"
          }`}
        >
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}
