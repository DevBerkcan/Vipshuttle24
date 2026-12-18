import type { Metadata, Viewport } from "next";
import { headers } from 'next/headers';
import { Montserrat, Outfit } from "next/font/google";
import "./globals.css";
import { LangProvider } from "@/i18n/LangContext";
import JsonLd from "@/components/JsonLd";
import { graph, organizationNode, serviceCatalogNode, websiteNode } from "@/lib/schema";

// ─── Fonts: self-hosted via next/font (no request to Google servers → GDPR-friendly, faster) ──
const outfit = Outfit({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
  variable: "--font-outfit",
});
const montserrat = Montserrat({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-montserrat",
});

// ─── Viewport (separate export required by Next.js 14+) ──────────────────────
export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  width: "device-width",
  initialScale: 1,
};

// ─── Metadata ─────────────────────────────────────────────────────────────────
export const metadata: Metadata = {
  metadataBase: new URL("https://vipshuttle-24.de"),
  title: {
    default: "VIPSHUTTLE24",
    template: "%s | VIPSHUTTLE24",
  },
  description:
    "VIPSHUTTLE24 – Premium Chauffeur Service für Unternehmen und VIPs in Düsseldorf, NRW und ganz Deutschland: Business-Fahrten, Flughafentransfer, Messe-Shuttle, Roadshows.",
  authors: [{ name: "VIPSHUTTLE24", url: "https://vipshuttle-24.de" }],
  creator: "VIPSHUTTLE24",
  publisher: "VIPSHUTTLE24",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og-image.jpg"],
  },
  category: "transportation",
};

// ─── Root Layout ──────────────────────────────────────────────────────────────
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = headers().get('x-vip-locale') === 'en' ? 'en' : 'de';

  return (
    <html lang={locale} className={`${outfit.variable} ${montserrat.variable}`}>
      <head>
        {/* Structured Data: company entity graph (page-specific nodes are added per page) */}
        <JsonLd data={graph(organizationNode(), websiteNode(), serviceCatalogNode())} />

        {/* Geo tags */}
        <meta name="geo.region" content="DE-NW" />
        <meta name="geo.placename" content="Düsseldorf" />
        <meta name="geo.position" content="51.2217;6.7762" />
        <meta name="ICBM" content="51.2217, 6.7762" />

        {/* Favicon */}
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/favicon-32x32.png" type="image/png" sizes="32x32" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />

        {/* Preload hero poster (LCP image) */}
        <link rel="preload" as="image" href="/13.webp" />

      </head>
      <body><LangProvider initialLang={locale}>{children}</LangProvider></body>
    </html>
  );
}
