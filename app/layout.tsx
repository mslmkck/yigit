import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://yigityapi.com"),
  title: "Yiğit Yapı | Güvenilir İnşaat ve Yapı Çözümleri",
  description:
    "Yiğit Yapı; konut, ticari yapı, anahtar teslim inşaat, tadilat ve proje geliştirme alanlarında güvenilir, kaliteli ve modern yapı çözümleri sunar.",
  keywords: [
    "Yiğit Yapı",
    "Gaziantep inşaat firması",
    "inşaat firması",
    "anahtar teslim inşaat",
    "konut projeleri",
    "ticari yapı",
    "müteahhitlik hizmetleri",
    "tadilat ve yenileme",
    "kat karşılığı inşaat",
    "sosyal sorumluluk",
    "ağaç dikimi bağışı",
    "mama bağışı",
  ],
  openGraph: {
    title: "Yiğit Yapı | Güvenle Yükselen Yapılar",
    description:
      "Modern yapı çözümleri, kaliteli işçilik ve sosyal sorumluluk anlayışıyla Yiğit Yapı.",
    url: "https://yigityapi.com",
    siteName: "Yiğit Yapı",
    locale: "tr_TR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className="scroll-smooth">
      <body>{children}</body>
    </html>
  );
}
