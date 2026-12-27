import type { Metadata, Viewport } from "next";

import { Logo } from "@/components/brand/Logo";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { SkipLink } from "@/components/layout/SkipLink";
import { business } from "@/config/business";
import { seo } from "@/config/seo";
import { getLogo, isStackedLogo } from "@/lib/brand";
import { archivo, instrumentSerif } from "@/lib/fonts";

import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(seo.siteUrl),
  title: seo.title,
  description: seo.description,
  applicationName: business.name,
  authors: [{ name: business.name }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: seo.locale,
    url: "/",
    siteName: business.name,
    title: seo.title.default,
    description: seo.description,
  },
  twitter: {
    card: "summary_large_image",
    title: seo.title.default,
    description: seo.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: seo.themeColor,
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      data-scroll-behavior="smooth"
      data-logo={isStackedLogo(getLogo()) ? "stacked" : undefined}
      className={`${archivo.variable} ${instrumentSerif.variable}`}
    >
      <body>
        <SkipLink />
        <Header
          logo={
            <Logo
              surface="light"
              className="h-9 sm:h-10 lg:h-11"
              stackedClassName="h-16 lg:h-[4.5rem]"
              eager
            />
          }
        />
        <main id="conteudo" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
