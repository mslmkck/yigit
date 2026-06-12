type BrandLogoProps = {
  variant?: "light" | "dark";
  compact?: boolean;
};

export default function BrandLogo({ variant = "light", compact = false }: BrandLogoProps) {
  const textColor = variant === "light" ? "text-white" : "text-text-dark";
  const subColor = variant === "light" ? "text-white/60" : "text-text-muted";

  return (
    <span className="inline-flex items-center gap-3">
      <span className="relative grid size-12 shrink-0 place-items-center overflow-hidden rounded-md border border-gold/40 bg-navy shadow-lg shadow-black/15">
        <span className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(214,177,109,0.25),transparent_45%)]" />
        <svg
          viewBox="0 0 48 48"
          aria-hidden="true"
          className="relative size-9"
          fill="none"
        >
          <path
            d="M9 28.5 24 13l15 15.5"
            stroke="#D6B16D"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M16 27v10h16V27"
            stroke="#F8F6F1"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path
            d="M21 37V25.5h6V37"
            stroke="#D6B16D"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path d="M13 39h22" stroke="#B78A3D" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      </span>
      {!compact ? (
        <span className="grid leading-tight">
          <span className={`font-heading text-lg font-semibold tracking-wide ${textColor}`}>
            Yiğit Yapı
          </span>
          <span className={`text-[11px] font-medium uppercase tracking-[0.22em] ${subColor}`}>
            Yapı ve Proje
          </span>
        </span>
      ) : null}
    </span>
  );
}
