import { Montserrat, JetBrains_Mono, Allura } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";

import Footer from "@/components/layout/Footer";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "800"],
  variable: "--font-montserrat",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
});

const allura = Allura({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-allura",
  display: "swap",
});

const siteUrl = "https://weblisssolutions.com";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "WebLiss Solutions | Agence web & digitale au Maroc",
    template: "%s | WebLiss Solutions",
  },
  description:
    "WebLiss Solutions crée des sites web, identités visuelles et expériences digitales premium pour les entreprises au Maroc. Le digital, taillé pour les gentlemen.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "fr_MA",
    url: siteUrl,
    siteName: "WebLiss Solutions",
    title: "WebLiss Solutions | Agence web & digitale au Maroc",
    description:
      "Sites web, identités visuelles et expériences digitales premium pour les entreprises au Maroc.",
  },
  twitter: {
    card: "summary_large_image",
    title: "WebLiss Solutions | Agence web & digitale au Maroc",
    description:
      "Sites web, identités visuelles et expériences digitales premium pour les entreprises au Maroc.",
  },
  robots: { index: true, follow: true },
};

export const viewport = {
  themeColor: "#141414",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="fr"
      className={`${montserrat.variable} ${jetbrains.variable} ${allura.variable}`}
    >
      <Navbar/>
      <body>{children}
     <Footer />
      </body>
    </html>
  );
}