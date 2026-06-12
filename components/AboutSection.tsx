import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";
import { aboutHighlights } from "@/data/siteContent";
import Image from "next/image";

export default function AboutSection() {
  return (
    <section id="hakkimizda" className="section-padding bg-warm-white">
      <div className="container-wide grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <Reveal className="premium-card relative min-h-[520px] overflow-hidden bg-stone-200">
          <Image
            src="/images/about-construction-site.jpg"
            alt="Yiğit Yapı saha uygulaması ve yapı detayı"
            fill
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy/60 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-7 text-white">
            <p className="font-heading text-2xl font-semibold">
              Sadece yapı değil, güven ve değer inşa ederiz.
            </p>
          </div>
        </Reveal>

        <div>
          <SectionHeader
            eyebrow="Hakkımızda"
            title="Sağlam yapılar, güvenilir süreçler ve kalıcı değerler."
          />
          <Reveal delay={0.1} className="mt-7 space-y-5 text-base leading-8 text-text-muted md:text-lg">
            <p>
              Yiğit Yapı, yapı sektöründe kaliteyi, güveni ve modern uygulama
              anlayışını merkeze alan bir inşaat firmasıdır. Her projede
              yalnızca fiziksel bir yapı ortaya koymayı değil; kullanıcısına
              değer katan, çevresine uyum sağlayan ve uzun yıllar güvenle
              kullanılabilecek alanlar üretmeyi hedefler.
            </p>
            <p>
              Planlamadan uygulamaya, malzeme seçiminden teslim sürecine kadar
              her aşamada titiz bir çalışma disiplini benimseriz. Müşteri
              memnuniyeti, zamanında teslim, kaliteli işçilik ve şeffaf iletişim
              Yiğit Yapı’nın temel çalışma prensipleridir.
            </p>
          </Reveal>

          <div className="mt-9 grid gap-4 sm:grid-cols-2">
            {aboutHighlights.map((item, index) => {
              const Icon = item.icon;
              return (
                <Reveal
                  key={item.title}
                  delay={index * 0.06}
                  className="premium-card border border-border-soft bg-white p-6 transition hover:-translate-y-1 hover:border-gold/40 hover:shadow-xl"
                >
                  <Icon className="text-gold" size={26} />
                  <h3 className="mt-5 font-heading text-xl font-semibold text-text-dark">
                    {item.title}
                  </h3>
                  <p className="mt-3 leading-7 text-text-muted">{item.text}</p>
                </Reveal>
              );
            })}
          </div>

          <Reveal delay={0.2} className="mt-9">
            <a
              href="#iletisim"
              className="inline-flex border border-gold px-6 py-4 font-semibold text-gold transition hover:bg-gold hover:text-navy"
            >
              Firmamızı Tanıyın
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
