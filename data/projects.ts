export type Project = {
  title: string;
  category: string;
  location: string;
  status: string;
  description: string;
  image: string;
  alt: string;
};

// Gerçek proje fotoğrafları hazır olduğunda bu placeholder görseller değiştirilmelidir.
export const projects: Project[] = [
  {
    title: "Modern Konut Projesi",
    category: "Konut",
    location: "Gaziantep",
    status: "Devam Eden Proje",
    description: "Modern yaşam standartlarına uygun, ferah ve güvenli konut alanları.",
    image: "/images/project-residential.jpg",
    alt: "Modern konut projesi dış cephe görünümü",
  },
  {
    title: "Ticari Yapı Uygulaması",
    category: "Ticari",
    location: "Gaziantep",
    status: "Tamamlanan Proje",
    description:
      "İşletme ihtiyaçlarına göre planlanan, fonksiyonel ve uzun ömürlü ticari yapı.",
    image: "/images/project-commercial.jpg",
    alt: "Ticari yapı uygulaması cam cephe detayı",
  },
  {
    title: "Anahtar Teslim Yapı",
    category: "Anahtar Teslim",
    location: "Gaziantep",
    status: "Devam Eden Proje",
    description:
      "Planlama, uygulama ve teslim süreçleri uçtan uca yönetilen yapı projesi.",
    image: "/images/project-turnkey.jpg",
    alt: "Anahtar teslim yapı şantiyesi ve mimari detay",
  },
  {
    title: "Tadilat ve Yenileme Çalışması",
    category: "Yenileme",
    location: "Gaziantep",
    status: "Tamamlanan Proje",
    description:
      "Mevcut alanların modern, kullanışlı ve estetik hale getirildiği yenileme çalışması.",
    image: "/images/project-renovation.jpg",
    alt: "Yenilenmiş modern iç mekan uygulaması",
  },
];
