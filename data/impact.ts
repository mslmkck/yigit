import type { LucideIcon } from "lucide-react";
import { HandHeart, Leaf, Sprout } from "lucide-react";

export type ImpactCardItem = {
  label: string;
  title: string;
  text: string;
  icon: LucideIcon;
  image: string;
  alt: string;
};

export const impactCards: ImpactCardItem[] = [
  {
    label: "Doğa İçin Katkı",
    title: "Doğaya Nefes Oluyoruz",
    text: "Daha yeşil ve yaşanabilir bir gelecek için fidan bağışlarıyla doğaya kalıcı katkı sunmayı önemsiyoruz.",
    icon: Sprout,
    image: "/images/impact-tree.jpg",
    alt: "Toprağa dikilen genç fidanlar",
  },
  {
    label: "Can Dostlar İçin",
    title: "Can Dostlara Destek",
    text: "Barınaklardaki ve sokaktaki can dostlarımızın yaşam koşullarına katkı sağlamak amacıyla mama desteğinde bulunuyoruz.",
    icon: HandHeart,
    image: "/images/impact-dog-food.jpg",
    alt: "Barınaktaki köpekler için mama desteği",
  },
  {
    label: "Sosyal Sorumluluk",
    title: "Her Projede Bir İyilik",
    text: "İnşa ettiğimiz her yapının yanında, topluma ve çevreye değer katan bir iyilik anlayışını da yaşatıyoruz.",
    icon: Leaf,
    image: "/images/impact-social.jpg",
    alt: "Doğaya katkı ve sosyal sorumluluk çalışması",
  },
];

export const impactCounters = [
  { value: "250+", label: "Fidan Desteği" },
  { value: "1.000 kg+", label: "Mama Katkısı" },
  { value: "5+", label: "Destek Noktası" },
  { value: "2", label: "Sosyal Katkı Alanı" },
];

export const impactGallery = [
  {
    title: "Fidan Bağışı",
    image: "/images/gallery-sapling.jpg",
    alt: "Fidan bağışı çalışması",
  },
  {
    title: "Mama Teslimi",
    image: "/images/impact-dog-food.jpg",
    alt: "Can dostlar için mama teslimi",
  },
  {
    title: "Barınak Desteği",
    image: "/images/gallery-shelter.jpg",
    alt: "Barınak desteği çalışması",
  },
  {
    title: "Toplumsal Katkı",
    image: "/images/gallery-team.jpg",
    alt: "Toplumsal katkı için ekip çalışması",
  },
];

export const impactTimeline = [
  {
    title: "Fidan Bağışı Programı",
    text: "Doğaya katkı sunmak amacıyla düzenli fidan bağışı planlamaları.",
  },
  {
    title: "Mama Desteği",
    text: "Barınak ve ihtiyaç noktalarına mama desteği.",
  },
  {
    title: "Belgelendirme",
    text: "Bağış ve destek süreçlerinin şeffaf şekilde kayıt altına alınması.",
  },
  {
    title: "Süreklilik",
    text: "Sosyal katkı çalışmalarının dönemsel olarak sürdürülmesi.",
  },
];
