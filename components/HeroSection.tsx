"use client";

import { heroBadges, trustPillars } from "@/data/siteContent";
import { ArrowDown, ArrowRight } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";

export default function HeroSection() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 700], [0, 120]);

  return (
    <section
      id="anasayfa"
      className="bg-noise relative min-h-[100svh] overflow-hidden bg-navy pt-24 text-white md:pt-28"
    >
      <motion.div style={{ y }} className="absolute inset-0">
        <Image
          src="/images/hero-modern-building.jpg"
          alt="Yiğit Yapı modern yapı ve mimari cephe görseli"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-40"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/80 to-navy/40" />
      <div className="architectural-grid absolute inset-0 opacity-30" />
      <motion.div
        aria-hidden="true"
        className="absolute right-[8%] top-24 hidden h-72 w-px bg-gradient-to-b from-transparent via-gold-soft/70 to-transparent lg:block"
        animate={{ y: [0, 36, 0], opacity: [0.35, 0.85, 0.35] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden="true"
        className="absolute right-[18%] top-40 hidden h-px w-80 bg-gradient-to-r from-transparent via-gold-soft/50 to-transparent lg:block"
        animate={{ x: [0, -42, 0], opacity: [0.25, 0.75, 0.25] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-navy to-transparent" />

      <div className="container-wide relative z-10 grid min-h-[calc(100svh-6rem)] items-center gap-12 pb-14 md:min-h-[calc(100svh-7rem)] md:pb-16 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mb-5 flex items-center gap-4 md:mb-7"
          >
            <span className="gold-line" />
            <span className="text-sm font-semibold uppercase tracking-[0.24em] text-gold-soft">
              Modern ve güvenilir yapı çözümleri
            </span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-heading text-4xl font-semibold leading-[1.06] text-balance sm:text-6xl lg:text-7xl"
          >
            Güvenle Yükselen Yapılar, Değer Katan Projeler
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-5 max-w-2xl text-base leading-7 text-white/75 md:mt-7 md:text-xl md:leading-8"
          >
            Yiğit Yapı; modern yapı çözümleri, kaliteli işçilik ve güvenilir
            proje yönetimi anlayışıyla yaşam alanlarına kalıcı değer katar.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-4 max-w-2xl text-sm leading-7 text-white/60 md:text-base md:leading-8"
          >
            Konut, ticari yapı, anahtar teslim inşaat ve proje geliştirme
            alanlarında; estetik, dayanıklılık ve güveni aynı çatı altında
            buluşturuyoruz.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-7 flex flex-col gap-3 sm:flex-row md:mt-9"
          >
            <a
              href="#projeler"
              className="inline-flex items-center justify-center gap-3 bg-gold px-6 py-4 font-semibold text-navy transition hover:bg-gold-soft"
            >
              Projelerimizi İnceleyin <ArrowRight size={18} />
            </a>
            <a
              href="#iletisim"
              className="inline-flex items-center justify-center border border-white/20 px-6 py-4 font-semibold text-white transition hover:border-gold/70 hover:text-gold-soft"
            >
              Bize Ulaşın
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-7 flex flex-wrap gap-3 md:mt-9"
          >
            {heroBadges.map((badge) => (
              <span
                key={badge}
                className="border border-white/10 bg-white/10 px-4 py-2 text-sm text-white/75 backdrop-blur"
              >
                {badge}
              </span>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 32 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.35 }}
          className="relative hidden lg:block"
        >
          <div className="premium-card ml-auto max-w-md border border-white/10 bg-white/10 p-6 shadow-2xl shadow-black/30 backdrop-blur-xl">
            <p className="text-sm uppercase tracking-[0.22em] text-gold-soft">
              Yiğit Yapı
            </p>
            <p className="mt-4 font-heading text-3xl font-semibold">
              Modern Yapılar
            </p>
            <p className="mt-2 text-white/60">Güvenilir Çözümler</p>
            <div className="mt-8 grid grid-cols-2 gap-3">
              {trustPillars.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="rounded-md border border-white/10 bg-navy/40 p-4 transition hover:-translate-y-1 hover:border-gold/40">
                    <Icon className="mb-4 text-gold-soft" size={22} />
                    <p className="text-sm font-medium text-white/80">{item.label}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>

      <a
        href="#hakkimizda"
        aria-label="Aşağı kaydır"
        className="absolute bottom-7 left-1/2 z-20 hidden -translate-x-1/2 items-center gap-2 text-xs uppercase tracking-[0.24em] text-white/60 md:flex"
      >
        <ArrowDown size={16} className="animate-bounce" /> Keşfet
      </a>
    </section>
  );
}
