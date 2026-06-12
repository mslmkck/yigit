import type { LucideIcon } from "lucide-react";
import {
  BriefcaseBusiness,
  Building,
  DraftingCompass,
  Hammer,
  HardHat,
  Home,
  Layers3,
  Ruler,
} from "lucide-react";

export type Service = {
  title: string;
  text: string;
  icon: LucideIcon;
};

export const services: Service[] = [
  {
    title: "Anahtar Teslim İnşaat",
    text: "Planlamadan teslim aşamasına kadar tüm süreci profesyonel şekilde yönetiyor, güvenilir anahtar teslim çözümler sunuyoruz.",
    icon: HardHat,
  },
  {
    title: "Konut Projeleri",
    text: "Modern yaşam ihtiyaçlarına uygun, estetik ve dayanıklı konut projeleri geliştiriyoruz.",
    icon: Home,
  },
  {
    title: "Ticari Yapılar",
    text: "İşletmelerin ihtiyaçlarına uygun, fonksiyonel ve uzun ömürlü ticari yapı çözümleri üretiyoruz.",
    icon: Building,
  },
  {
    title: "Kat Karşılığı İnşaat",
    text: "Arsa sahipleri için güvenilir, şeffaf ve değer odaklı kat karşılığı inşaat süreçleri yürütüyoruz.",
    icon: Layers3,
  },
  {
    title: "Tadilat ve Yenileme",
    text: "Mevcut yaşam ve çalışma alanlarını modern, kullanışlı ve estetik hale getiriyoruz.",
    icon: Hammer,
  },
  {
    title: "Proje Geliştirme",
    text: "Fikir aşamasından uygulamaya kadar projeleri teknik, estetik ve ekonomik açıdan değerlendiriyoruz.",
    icon: DraftingCompass,
  },
  {
    title: "Taahhüt Hizmetleri",
    text: "Belirlenen kalite, süre ve bütçe hedefleri doğrultusunda taahhüt projelerini disiplinli şekilde tamamlıyoruz.",
    icon: BriefcaseBusiness,
  },
  {
    title: "Danışmanlık",
    text: "Yapı, uygulama, maliyet ve süreç yönetimi konularında doğru kararlar almanız için destek sağlıyoruz.",
    icon: Ruler,
  },
];
