import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";
import { processSteps } from "@/data/siteContent";

export default function ProcessSection() {
  return (
    <section className="section-padding bg-warm-white">
      <div className="container-wide">
        <SectionHeader
          eyebrow="Çalışma Sürecimiz"
          title="Planlı, şeffaf ve kontrollü ilerleyen proje yönetimi."
          align="center"
        />

        <div className="relative mt-14">
          <div className="absolute left-5 top-0 hidden h-px w-full bg-border-soft lg:block" />
          <div className="grid gap-6 lg:grid-cols-5">
            {processSteps.map((step, index) => (
              <Reveal key={step.title} delay={index * 0.08} className="relative">
                <article className="premium-card relative border-l border-border-soft bg-white p-6 lg:border-l-0 lg:border-t lg:pt-12">
                  <div className="flex items-start gap-4 lg:block">
                    <span className="grid size-10 shrink-0 place-items-center bg-gold font-heading font-semibold text-navy lg:absolute lg:left-6 lg:top-0 lg:-translate-y-1/2">
                      {index + 1}
                    </span>
                    <h3 className="pt-1 font-heading text-xl font-semibold leading-snug text-text-dark lg:pt-0">
                      {step.title}
                    </h3>
                  </div>
                  <p className="mt-4 leading-7 text-text-muted">{step.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
