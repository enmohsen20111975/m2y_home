import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "next-themes";
import { M2yLocaleProvider } from "@/components/m2y/locale";
import { BASE_URL, EDUCATION_URL, INVESTMENT_URL } from "@/components/m2y/content";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_NAME = "M2Y Developers | m2y.net";
const TITLE_AR = "M2Y Developers — البوابة الرسمية: تعليم هندسي، شهادات دولية، محاكيات صناعية، استثمار، وأدوات مجانية";
const TITLE_EN = "M2Y Developers — Official Portal: Engineering Education, Certifications, Industrial Simulators, Investment & Free Tools";
const DESCRIPTION_AR =
  "البوابة الرسمية لمجموعة M2Y Developers: منصة التعليم الذكي والشهادات المهنية الدولية السبع، بوابة الثانوية العامة المصرية، جناح الهندسة بـ20 حاسبة صناعية و298 معادلة تفاعلية و22 مقررًا جامعيًا وأكثر من 20 محاكيًا حيًا، منصة الاستثمار invist.m2y.net، وسبع أدوات مجانية تعمل بالكامل داخل المتصفح — عربي أولًا، أرقام موثقة، صفر ادعاءات ذكاء اصطناعي.";
const DESCRIPTION_EN =
  "The official portal of M2Y Developers: Smart Education with 7 international certifications, the Egyptian high-school science portal, the engineering suite with 20 industrial calculators, 298 interactive equations, 22 university courses and 20+ live simulators, the invist.m2y.net investment platform, and 7 browser-native free tools — Arabic-first, verified numbers, zero AI claims.";

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: { default: SITE_NAME, template: "%s | M2Y Developers" },
  description: DESCRIPTION_AR,
  alternates: {
    canonical: "/",
    languages: { ar: BASE_URL, en: BASE_URL },
  },
  keywords: [
    "M2Y Developers", "m2y.net", "التعليم الذكي", "شهادات مهنية دولية", "CMRP", "CAMA", "CRE", "PMP",
    "Six Sigma", "MLT", "CRL", "الثانوية العامة المصرية", "محاكيات هندسية", "حاسبات صناعية",
    "SINAMICS", "استثمار وتحليلات مالية", "أدوات مجانية في المتصفح", "engineering education",
    "industrial simulators", "power factor correction", "browser tools",
  ],
  authors: [{ name: "M2Y Developers", url: BASE_URL }],
  creator: "M2Y Developers",
  publisher: "M2Y Developers",
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "ar_EG",
    alternateLocale: ["en_US"],
    url: BASE_URL,
    title: TITLE_AR,
    description: DESCRIPTION_AR,
    images: [{ url: `${BASE_URL}/og-image.png`, width: 1200, height: 630, alt: "M2Y Developers — engineering education & industrial systems" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE_EN,
    description: DESCRIPTION_EN,
    images: [`${BASE_URL}/og-image.png`],
  },
  icons: { icon: "/m2y-logo.svg", apple: "/m2y-logo.svg" },
  // Optional, build-time env hooks (no secrets): Google Search Console + GA4.
  verification: process.env.NEXT_PUBLIC_GSC_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION }
    : undefined,
  other: process.env.NEXT_PUBLIC_GA4_ID
    ? { "m2y-analytics": process.env.NEXT_PUBLIC_GA4_ID }
    : undefined,
};

/** Optional GA4 loader — rendered only when NEXT_PUBLIC_GA4_ID is set at build time. */
function Analytics() {
  const ga4Id = process.env.NEXT_PUBLIC_GA4_ID;
  if (!ga4Id) return null;
  return (
    <>
      <script async src={`https://www.googletagmanager.com/gtag/js?id=${ga4Id}`} />
      <script
        dangerouslySetInnerHTML={{
          __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${ga4Id}');`,
        }}
      />
    </>
  );
}

/** Structured data: Organization + WebSite + ItemList of M2Y platforms. */
function JsonLd() {
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "M2Y Developers",
    alternateName: ["M2Y", "مجموعة M2Y للتطوير"],
    url: BASE_URL,
    logo: `${BASE_URL}/m2y-logo.svg`,
    description:
      "Arabic-first engineering education & industrial group: certifications, school portal, engineering simulators, investment analytics and browser-native tools.",
    sameAs: [EDUCATION_URL, INVESTMENT_URL],
    knowsLanguage: ["ar", "en"],
  };
  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: BASE_URL,
    inLanguage: ["ar", "en"],
    publisher: { "@type": "Organization", name: "M2Y Developers", url: BASE_URL },
  };
  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "M2Y Developers official platforms",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "M2Y Smart Education — Certifications & Egyptian High-School Portal", url: EDUCATION_URL },
      { "@type": "ListItem", position: 2, name: "M2Y Engineering Suite & Industrial Simulators", url: `${EDUCATION_URL}/engineering` },
      { "@type": "ListItem", position: 3, name: "M2Y Browser-Native Free Tools", url: `${EDUCATION_URL}/free-tools` },
      { "@type": "ListItem", position: 4, name: "M2Y Investment & Financial Analytics", url: INVESTMENT_URL },
    ],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(website) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemList) }} />
    </>
  );
}

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
          <M2yLocaleProvider>{children}</M2yLocaleProvider>
          <Toaster />
        </ThemeProvider>
        <JsonLd />
        <Analytics />
      </body>
    </html>
  );
}
