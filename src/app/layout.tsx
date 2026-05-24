import type { Metadata } from "next";
import { Outfit, Noto_Sans_Arabic } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const notoSansArabic = Noto_Sans_Arabic({
  variable: "--font-noto-arabic",
  subsets: ["arabic"],
  weight: ["400", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Madinah Scrollytelling — Sejarah Kebudayaan Islam",
  description:
    "Media pembelajaran interaktif Sejarah Kebudayaan Islam Kelas X Madrasah Aliyah — Perkembangan Islam Masa Rasulullah Saw Periode Madinah",
  keywords: [
    "Sejarah Kebudayaan Islam",
    "SKI",
    "Madrasah Aliyah",
    "Madinah",
    "Yatsrib",
    "Hijrah",
    "Piagam Madinah",
    "pembelajaran interaktif",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${outfit.variable} ${notoSansArabic.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
