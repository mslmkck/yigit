import { footerServiceLinks, navItems } from "@/data/siteContent";
import BrandLogo from "@/components/BrandLogo";

export default function Footer() {
  const corporateLinks = navItems.filter((item) => item.href !== "#anasayfa" && item.href !== "#iletisim");

  return (
    <footer className="bg-navy text-white">
      <div className="container-wide grid gap-10 border-b border-white/10 py-14 lg:grid-cols-[1.25fr_0.75fr_0.75fr_0.75fr]">
        <div>
          <a href="#anasayfa" className="flex items-center gap-3">
            <BrandLogo />
          </a>
          <p className="mt-6 max-w-md leading-8 text-white/60">
            Yiğit Yapı; güvenilir yapı çözümleri, kaliteli işçilik ve toplumsal
            duyarlılık anlayışıyla modern yaşam alanları inşa eder.
          </p>
        </div>
        <div>
          <h3 className="font-heading text-lg font-semibold">Kurumsal</h3>
          <div className="mt-5 grid gap-3 text-white/60">
            {corporateLinks.map((item) => (
              <a key={item.href} href={item.href} className="transition hover:text-gold-soft">
                {item.label}
              </a>
            ))}
          </div>
        </div>
        <div>
          <h3 className="font-heading text-lg font-semibold">Hizmetler</h3>
          <div className="mt-5 grid gap-3 text-white/60">
            {footerServiceLinks.map((item) => (
              <a key={item} href="#hizmetler" className="transition hover:text-gold-soft">
                {item}
              </a>
            ))}
          </div>
        </div>
        <div>
          <h3 className="font-heading text-lg font-semibold">İletişim</h3>
          <div className="mt-5 grid gap-3 text-white/60">
            <span>Gaziantep / Türkiye</span>
            <a href="tel:+905XXXXXXXXX" className="transition hover:text-gold-soft">
              +90 5XX XXX XX XX
            </a>
            <a href="mailto:info@yigityapi.com" className="transition hover:text-gold-soft">
              info@yigityapi.com
            </a>
          </div>
        </div>
      </div>
      <div className="container-wide py-6 text-sm text-white/50">
        © 2026 Yiğit Yapı. Tüm hakları saklıdır.
      </div>
    </footer>
  );
}
