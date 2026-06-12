import type { LucideIcon } from "lucide-react";
import {
  BadgeCheck,
  Building2,
  CheckCircle2,
  Clock3,
  HandHeart,
  Leaf,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

export const navItems = [
  { label: "Ana Sayfa", href: "#anasayfa" },
  { label: "Hakkımızda", href: "#hakkimizda" },
  { label: "Hizmetler", href: "#hizmetler" },
  { label: "Projeler", href: "#projeler" },
  { label: "İyilik ve Etki", href: "#iyilik-ve-etki" },
  { label: "İletişim", href: "#iletisim" },
];

export const heroBadges = [
  "Kaliteli İşçilik",
  "Güvenilir Hizmet",
  "Zamanında Teslim",
  "Duyarlı Yaklaşım",
];

// Gerçek firma verileriyle değiştirilebilir.
export const stats = [
  { value: "10+", label: "Tamamlanan Proje" },
  { value: "5+", label: "Yıllık Saha Deneyimi" },
  { value: "100%", label: "Kalite Odaklı Yaklaşım" },
  { value: "2", label: "Sosyal Katkı Alanı" },
];

export const aboutHighlights: Array<{
  title: string;
  text: string;
  icon: LucideIcon;
}> = [
  {
    title: "Güven",
    text: "Her aşamada açık iletişim ve güvenilir iş takibi.",
    icon: ShieldCheck,
  },
  {
    title: "Kalite",
    text: "Malzeme, işçilik ve uygulama süreçlerinde yüksek standart.",
    icon: BadgeCheck,
  },
  {
    title: "Değer",
    text: "Bugüne ve geleceğe değer katan yaşam alanları.",
    icon: Sparkles,
  },
  {
    title: "Duyarlılık",
    text: "Doğaya ve can dostlara katkı sunan sosyal sorumluluk anlayışı.",
    icon: HandHeart,
  },
];

export const processSteps = [
  {
    title: "İhtiyaç Analizi",
    text: "Projenin beklentilerini, kullanım amacını, bütçesini ve teknik ihtiyaçlarını detaylı şekilde analiz ederiz.",
  },
  {
    title: "Planlama ve Projelendirme",
    text: "Uygulama sürecini doğru yönetebilmek için teknik planlama, malzeme seçimi ve zaman çizelgesi oluştururuz.",
  },
  {
    title: "Uygulama",
    text: "Belirlenen kalite standartlarına uygun şekilde saha uygulamasını disiplinli biçimde yürütürüz.",
  },
  {
    title: "Kontrol ve Kalite Takibi",
    text: "Her aşamada işçilik, malzeme ve uygulama kalitesini kontrol ederiz.",
  },
  {
    title: "Teslim ve Destek",
    text: "Projeyi zamanında teslim eder, ihtiyaç halinde teslim sonrası destek sürecini sürdürürüz.",
  },
];

export const contactDetails = [
  { label: "Telefon", value: "+90 5XX XXX XX XX", href: "tel:+905XXXXXXXXX", icon: Phone },
  { label: "WhatsApp", value: "+90 5XX XXX XX XX", href: "https://wa.me/905XXXXXXXXX", icon: Phone },
  { label: "E-posta", value: "info@yigityapi.com", href: "mailto:info@yigityapi.com", icon: Mail },
  { label: "Adres", value: "Gaziantep / Türkiye", href: "#", icon: MapPin },
];

export const serviceOptions = [
  "Anahtar Teslim İnşaat",
  "Konut Projesi",
  "Ticari Yapı",
  "Tadilat ve Yenileme",
  "Kat Karşılığı İnşaat",
  "Diğer",
];

export const footerServiceLinks = [
  "Anahtar Teslim İnşaat",
  "Konut Projeleri",
  "Ticari Yapılar",
  "Tadilat ve Yenileme",
  "Proje Geliştirme",
];

export const trustPillars = [
  { label: "Modern Yapılar", icon: Building2 },
  { label: "Güvenilir Çözümler", icon: CheckCircle2 },
  { label: "Zamanında Teslim", icon: Clock3 },
  { label: "Duyarlı Yaklaşım", icon: Leaf },
];
