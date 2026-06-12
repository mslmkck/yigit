import Reveal from "@/components/Reveal";
import SectionHeader from "@/components/SectionHeader";
import { contactDetails, serviceOptions } from "@/data/siteContent";
import { MessageCircle, Send } from "lucide-react";

export default function ContactSection() {
  return (
    <section id="iletisim" className="section-padding bg-warm-beige/70">
      <div className="container-wide">
        <Reveal className="mb-14 bg-navy p-7 text-white md:p-12">
          <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
            <div>
              <h2 className="font-heading text-3xl font-semibold leading-tight text-balance md:text-5xl">
                Projeniz için güvenilir bir çözüm ortağı arıyorsanız, görüşelim.
              </h2>
              <p className="mt-5 max-w-3xl text-lg leading-8 text-white/70">
                Yiğit Yapı olarak ihtiyaçlarınıza uygun yapı çözümleri
                geliştirmek için buradayız. Teklif, proje görüşmesi veya detaylı
                bilgi için bizimle iletişime geçebilirsiniz.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
              <a
                href="#iletisim-formu"
                className="inline-flex items-center justify-center gap-2 bg-gold px-6 py-4 font-semibold text-navy transition hover:bg-gold-soft"
              >
                <Send size={18} /> Teklif Al
              </a>
              <a
                href="https://wa.me/905XXXXXXXXX"
                className="inline-flex items-center justify-center gap-2 border border-white/20 px-6 py-4 font-semibold text-white transition hover:border-green hover:text-green-muted"
              >
                <MessageCircle size={18} /> WhatsApp ile Ulaş
              </a>
            </div>
          </div>
        </Reveal>

        <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr]">
          <div>
            <SectionHeader
              eyebrow="İletişim"
              title="Yeni projeniz için ilk adımı birlikte atalım."
            />
            <div className="mt-9 grid gap-4">
              {contactDetails.map((detail) => {
                const Icon = detail.icon;
                return (
                  <Reveal key={detail.label}>
                    <a
                      href={detail.href}
                      className="flex items-center gap-4 border border-border-soft bg-white p-5 transition hover:border-gold/50 hover:shadow-lg"
                    >
                      <span className="grid size-12 place-items-center bg-gold/10 text-gold">
                        <Icon size={22} />
                      </span>
                      <span>
                        <span className="block text-sm uppercase tracking-[0.16em] text-text-muted">
                          {detail.label}
                        </span>
                        <span className="mt-1 block font-semibold text-text-dark">
                          {detail.value}
                        </span>
                      </span>
                    </a>
                  </Reveal>
                );
              })}
            </div>
            <Reveal className="mt-5 min-h-56 border border-border-soft bg-white p-6">
              <div className="flex h-full min-h-44 items-center justify-center bg-warm-white text-center [background-image:linear-gradient(135deg,#e9e4d8_25%,transparent_25%),linear-gradient(45deg,#e9e4d8_25%,transparent_25%)] [background-size:28px_28px]">
                <p className="max-w-xs font-heading text-xl font-semibold text-text-dark">
                  Gaziantep / Türkiye
                </p>
              </div>
            </Reveal>
          </div>

          <Reveal id="iletisim-formu" className="border border-border-soft bg-white p-6 shadow-sm md:p-8">
            <form className="grid gap-5">
              <div className="grid gap-5 md:grid-cols-2">
                <label className="grid gap-2">
                  <span className="text-sm font-semibold text-text-dark">Ad Soyad</span>
                  <input
                    required
                    type="text"
                    className="border border-border-soft bg-warm-white px-4 py-4 outline-none transition focus:border-gold"
                    placeholder="Adınız Soyadınız"
                  />
                </label>
                <label className="grid gap-2">
                  <span className="text-sm font-semibold text-text-dark">Telefon</span>
                  <input
                    required
                    type="tel"
                    className="border border-border-soft bg-warm-white px-4 py-4 outline-none transition focus:border-gold"
                    placeholder="+90 5XX XXX XX XX"
                  />
                </label>
              </div>
              <div className="grid gap-5 md:grid-cols-2">
                <label className="grid gap-2">
                  <span className="text-sm font-semibold text-text-dark">E-posta</span>
                  <input
                    type="email"
                    className="border border-border-soft bg-warm-white px-4 py-4 outline-none transition focus:border-gold"
                    placeholder="ornek@mail.com"
                  />
                </label>
                <label className="grid gap-2">
                  <span className="text-sm font-semibold text-text-dark">Hizmet Türü</span>
                  <select className="border border-border-soft bg-warm-white px-4 py-4 outline-none transition focus:border-gold" defaultValue="">
                    <option value="" disabled>
                      Seçiniz
                    </option>
                    {serviceOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
              <label className="grid gap-2">
                <span className="text-sm font-semibold text-text-dark">Mesaj</span>
                <textarea
                  rows={6}
                  className="resize-none border border-border-soft bg-warm-white px-4 py-4 outline-none transition focus:border-gold"
                  placeholder="Projenizden kısaca bahsedin."
                />
              </label>
              <div className="flex flex-col gap-3 sm:flex-row">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 bg-navy px-6 py-4 font-semibold text-white transition hover:bg-gold hover:text-navy"
                >
                  <Send size={18} /> Mesaj Gönder
                </button>
                <a
                  href="https://wa.me/905XXXXXXXXX"
                  className="inline-flex items-center justify-center gap-2 border border-green px-6 py-4 font-semibold text-green transition hover:bg-green hover:text-white"
                >
                  <MessageCircle size={18} /> WhatsApp ile Hemen Ulaş
                </a>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
