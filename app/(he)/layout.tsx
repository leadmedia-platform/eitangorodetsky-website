import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Geist_Mono, Heebo } from "next/font/google";
import Navigation from "@/components/global/Navigation";
import Footer from "@/components/global/Footer";
import SkipLink from "@/components/global/SkipLink";
import Analytics from "@/components/global/Analytics";
import SchemaOrg from "@/components/global/SchemaOrg";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { SITE_TITLE_HE, SITE_DESCRIPTION_HE, SITE_URL, SHARE_IMAGE_HE } from "@/lib/constants";

const CLARITY_ID = process.env.NEXT_PUBLIC_CLARITY_ID?.trim();
import { getPersonSchema, getOrganizationSchema, getWebsiteSchema } from "@/lib/structured-data";
import "../globals.css";
import "../site.css";

// Geist has no Hebrew letters. Heebo takes its place under the same name, so every style still applies.
const heebo = Heebo({ variable: "--font-geist", subsets: ["hebrew", "latin"], display: "swap" });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"], display: "swap", preload: false });

export const viewport: Viewport = { themeColor: "#04262e" };

export const metadata: Metadata = {
  title: {
    default: SITE_TITLE_HE,
    template: "%s | איתן גורודצקי",
  },
  description: SITE_DESCRIPTION_HE,
  metadataBase: new URL(SITE_URL),
  verification: {
    google: "ixcUWOS4mgQdgw0e7-qg5RXSXZ5Xu9_CWmrZTvBF_eU",
    other: { "msvalidate.01": "B7A3559EBC311B1058CC5EB4C7E8A45C" },
  },
  keywords: ["איתן גורודצקי", "בניית אתרים לעסקים קטנים", "שיווק לעסקים קטנים", "פרסום בגוגל", "פרסום בפייסבוק"],
  authors: [{ name: "איתן גורודצקי", url: SITE_URL }],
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
  openGraph: {
    title: SITE_TITLE_HE,
    description: SITE_DESCRIPTION_HE,
    url: `${SITE_URL}/he`,
    siteName: "איתן גורודצקי",
    locale: "he_IL",
    images: [SHARE_IMAGE_HE],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE_HE,
    description: SITE_DESCRIPTION_HE,
    creator: "@ETHian82",
  },
  // No global canonical: each page sets its own.
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="he" dir="rtl" className={`${heebo.variable} ${geistMono.variable}`}>
      <head>
        <Script
          src="https://agentready.site/api/snippet/cmmfvwpu30001l204eedrvi0l/ar.js"
          strategy="afterInteractive"
        />
      </head>
      <body className="antialiased">
        <SchemaOrg data={getPersonSchema()} />
        <SchemaOrg data={getOrganizationSchema()} />
        <SchemaOrg data={getWebsiteSchema()} />
        <SkipLink>דילוג לתוכן</SkipLink>
        <Navigation lang="he" />
        <main id="main-content">{children}</main>
        <Footer lang="he" />
        <Analytics />
        <SpeedInsights />
        {CLARITY_ID && (
          // Not id="clarity": an element with that id becomes window.clarity and stops Clarity from starting.
          <Script id="ms-clarity" strategy="afterInteractive">
            {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y)})(window,document,"clarity","script","${CLARITY_ID}");`}
          </Script>
        )}
      </body>
    </html>
  );
}
