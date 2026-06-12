import Reveal from "@/components/Reveal";
import { impactGallery, impactTimeline } from "@/data/impact";
import { MessageCircle, Send } from "lucide-react";
import Image from "next/image";

export default function ImpactDetailedSection() {
  return (
    <section id="etki-detay" className="section-padding bg-warm-white">
      <div className="container-wide">
        <Reveal className="grid gap-9 bg-navy p-7 text-white md:p-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-gold-soft">
              Kurumsal duyarlılık
            </p>
            <h2 className="mt-5 font-heading text-3xl font-semibold leading-tight text-balance md:text-5xl">
              Yiğit Yapı için her yapı, yalnızca beton, demir ve projeden
              oluşmaz.
            </h2>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-white/70">
              Bir yapının gerçek değeri; çevresine kattığı fayda, insanlara
              sunduğu güven ve geleceğe bıraktığı iz ile ölçülür. Bu nedenle
              sosyal sorumluluk çalışmalarımızı kurumsal kimliğimizin doğal bir
              parçası olarak görüyoruz.
            </p>
          </div>
          <div className="border border-white/10 bg-white/10 p-6">
            <p className="font-heading text-2xl font-semibold">
              Birlikte daha fazla değer üretelim.
            </p>
            <p className="mt-4 leading-7 text-white/70">
              Projeleriniz, iş birlikleriniz veya sosyal sorumluluk önerileriniz
              için bizimle iletişime geçebilirsiniz.
            </p>
            <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              <a
                href="#iletisim"
                className="inline-flex items-center justify-center gap-2 bg-gold px-5 py-4 font-semibold text-navy transition hover:bg-gold-soft"
              >
                <Send size={18} /> İletişime Geç
              </a>
              <a
                href="https://wa.me/905XXXXXXXXX"
                className="inline-flex items-center justify-center gap-2 border border-white/20 px-5 py-4 font-semibold transition hover:border-green hover:text-green-muted"
              >
                <MessageCircle size={18} /> WhatsApp ile Yaz
              </a>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {impactGallery.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.05}>
              <article className="group relative aspect-[4/5] overflow-hidden bg-stone-200">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/10 to-transparent" />
                <h3 className="absolute bottom-5 left-5 font-heading text-2xl font-semibold text-white">
                  {item.title}
                </h3>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-4">
          {impactTimeline.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.06}>
              <article className="h-full border border-border-soft bg-white p-6">
                <span className="text-sm font-semibold uppercase tracking-[0.18em] text-green">
                  0{index + 1}
                </span>
                <h3 className="mt-5 font-heading text-xl font-semibold text-text-dark">
                  {item.title}
                </h3>
                <p className="mt-4 leading-7 text-text-muted">{item.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
