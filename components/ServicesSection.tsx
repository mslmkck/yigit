import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";
import ServiceCard from "@/components/ServiceCard";
import { services } from "@/data/services";

export default function ServicesSection() {
  return (
    <section id="hizmetler" className="section-padding bg-warm-beige/70">
      <div className="container-wide">
        <SectionHeader
          eyebrow="Hizmetlerimiz"
          title="İhtiyaca uygun, güvenilir ve modern yapı çözümleri."
          description="Yiğit Yapı olarak konut, ticari yapı, tadilat, proje geliştirme ve taahhüt alanlarında kapsamlı çözümler sunuyoruz."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <Reveal key={service.title} delay={index * 0.04}>
              <ServiceCard service={service} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
