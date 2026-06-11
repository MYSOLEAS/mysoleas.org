import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { siteConfig } from "@/data/site";
import { I18nProvider } from "@/i18n/I18nProvider";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Mysoleas.org | Building financial autonomy from Africa to the world",
    template: "%s | Mysoleas.org",
  },
  description: siteConfig.description,
  openGraph: {
    title: "Mysoleas.org",
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: "Mysoleas.org",
    images: [
      {
        url: "/images/mysoleas-hero.png",
        width: 1600,
        height: 900,
        alt: "Mysoleas institutional hero visual",
      },
    ],
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mysoleas.org",
    description: siteConfig.description,
    images: ["/images/mysoleas-hero.png"],
  },
  icons: {
    icon: [
      { url: "/images/pack/favicon.ico" },
      { url: "/images/pack/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/images/pack/favicon-64x64.png", sizes: "64x64", type: "image/png" },
    ],
    apple: [
      { url: "/images/pack/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  alternates: {
    canonical: siteConfig.url,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="fr">
      <body>
        <I18nProvider>
          <Header />
          {children}
          <Footer />
        </I18nProvider>
      </body>
    </html>
  );
}
