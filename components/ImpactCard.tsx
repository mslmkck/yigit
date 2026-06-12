import type { ImpactCardItem } from "@/data/impact";
import Image from "next/image";

export default function ImpactCard({ item }: { item: ImpactCardItem }) {
  const Icon = item.icon;

  return (
    <article className="premium-card group overflow-hidden border border-green/20 bg-white transition duration-300 hover:-translate-y-2 hover:border-green/40 hover:shadow-2xl hover:shadow-green/10">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={item.image}
          alt={item.alt}
          fill
          sizes="(min-width: 1024px) 33vw, 100vw"
          className="object-cover transition duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/70 to-transparent" />
        <span className="absolute bottom-5 left-5 bg-green-muted px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-navy">
          {item.label}
        </span>
      </div>
      <div className="p-7">
        <Icon className="text-green" size={28} />
        <h3 className="mt-5 font-heading text-2xl font-semibold text-text-dark">
          {item.title}
        </h3>
        <p className="mt-4 leading-7 text-text-muted">{item.text}</p>
      </div>
    </article>
  );
}
