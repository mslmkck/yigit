import ImpactCard from "@/components/ImpactCard";
import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";
import { impactCards, impactCounters } from "@/data/impact";
import { ArrowRight } from "lucide-react";

export default function ImpactSection() {
  return (
    <section id="iyilik-ve-etki" className="section-padding bg-green-muted/65">
      <div className="container-wide">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
          <SectionHeader
            eyebrow="İyilik ve Etki"
            title="Geleceği sadece betonla değil, iyilikle de inşa ediyoruz."
          />
          <Reveal className="space-y-5 text-base leading-8 text-text-muted md:text-lg">
            <p>
              Yiğit Yapı olarak yapı üretmenin yalnızca binalar inşa etmekten
              ibaret olmadığına inanıyoruz. Her proje, yaşadığımız çevreye,
              topluma ve canlılara karşı taşıdığımız sorumluluğun da bir
              parçasıdır.
            </p>
            <p>
              Bu anlayışla belirli dönemlerde ağaç dikimi bağışları
              gerçekleştiriyor, barınaklardaki ve sokaktaki can dostlarımız için
              mama desteği sağlıyoruz.
            </p>
            <a
              href="#etki-detay"
              className="inline-flex items-center gap-3 border border-green px-6 py-4 font-semibold text-green transition hover:bg-green hover:text-white"
            >
              İyilik ve Etki Çalışmalarımız <ArrowRight size={18} />
            </a>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {impactCards.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.07}>
              <ImpactCard item={item} />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10 grid gap-4 border border-green/20 bg-warm-white p-5 sm:grid-cols-2 lg:grid-cols-4">
          {impactCounters.map((counter) => (
            <div key={counter.label} className="p-4">
              <p className="font-heading text-4xl font-semibold text-green">
                {counter.value}
              </p>
              <p className="mt-2 text-sm uppercase tracking-[0.16em] text-text-muted">
                {counter.label}
              </p>
            </div>
          ))}
        </Reveal>
        <Reveal>
          <p className="mt-4 text-sm leading-7 text-text-muted">
            Rakamlar örnek olarak kullanılmıştır. Gerçek bağış ve destek verileri
            firma tarafından güncellenebilir.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
