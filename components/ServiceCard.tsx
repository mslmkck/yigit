import type { Service } from "@/data/services";

export default function ServiceCard({ service }: { service: Service }) {
  const Icon = service.icon;

  return (
    <article className="premium-card group relative h-full overflow-hidden border border-border-soft bg-white p-7 transition duration-300 hover:-translate-y-2 hover:border-gold/50 hover:shadow-2xl hover:shadow-navy/10">
      <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-gold to-gold-soft transition duration-300 group-hover:scale-x-100" />
      <div className="flex size-14 items-center justify-center border border-gold/25 bg-gold/10 text-gold transition group-hover:bg-gold group-hover:text-navy">
        <Icon size={25} />
      </div>
      <h3 className="mt-7 font-heading text-xl font-semibold text-text-dark">
        {service.title}
      </h3>
      <p className="mt-4 leading-7 text-text-muted">{service.text}</p>
    </article>
  );
}
