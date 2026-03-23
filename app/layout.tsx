import type { Metadata } from "next";
import { Bebas_Neue, Barlow, Barlow_Condensed } from "next/font/google";
import "./globals.css";

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
  display: "swap",
});

const barlow = Barlow({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-barlow",
  display: "swap",
});

const barlowCondensed = Barlow_Condensed({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-barlow-condensed",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ács és Alpin Kft. | Tetőfedés és Ipari Alpinista Munkák",
  description:
    "Ács és Alpin Kft. Tetőfedés, tetőszerkezet-építés, állványozás, bádogos és ipari alpinista munkák. Fejér megye, Budapest, országos kiszállás. Hívjon: +36-70-411-6390",
  keywords:
    "tetőfedés, tetőcsere, ipari alpinista, állványozás, bádogos munkák, Fejér megye, Budapest, Gánt, Nagy Péter, ács",
  openGraph: {
    title: "Ács és Alpin Kft. | Tetőfedés és Ipari Alpinista Munkák",
    description:
      "Tetőfedés és ipari alpinista munkák 2006 óta. Fejér megye, Budapest, országos kiszállás.",
    type: "website",
    locale: "hu_HU",
    siteName: "Ács és Alpin Kft.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="hu" className="scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      </head>
      <body
        className={`${bebasNeue.variable} ${barlow.variable} ${barlowCondensed.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
