import type { Metadata } from "next";
import { Playfair_Display, Montserrat } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const display = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-display-active",
  display: "swap",
});

const body = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body-active",
  display: "swap",
});

// === MEGA TAG CONFIG === (real Insurance Masters values)
const SITE_KEY = "yp7rd14z0pmtvan0";
const SITE_ID = "9e1ca792-6e1d-424f-9d21-d6e25290f9dc";
const GTM_ID = "GTM-T3MHBWQR";
// Meta Pixel — this customer IS on Meta.
const PIXEL_ID = "1061822174829723";

export const metadata: Metadata = {
  title:
    "Insurance Masters — Health Insurance as Low as $0/Month* | Enroll Now Through a Special Enrollment Period",
  description:
    "Had a recent life change? A licensed agent (not a call center) helps you enroll in an ACA plan right now through a Special Enrollment Period — plans as low as $0/month* for those who qualify. Licensed in SC, FL & GA. *Subject to income verification.",
  openGraph: {
    title:
      "Health Insurance as Low as $0/Month* — Enroll Now | Insurance Masters",
    description:
      "A licensed insurance agency, not a call center. See if a Special Enrollment Period lets you enroll today — personalized guidance at no cost. *Subject to income verification.",
    images: ["/images/hero-family.jpg"],
    type: "website",
  },
  icons: {
    icon: "/icon.png",
    apple: "/apple-icon.png",
  },
  robots: { index: false, follow: false }, // ads LP — not indexed
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const megaTagConfig = `window.MEGA_TAG_CONFIG={siteKey:"${SITE_KEY}",siteId:"${SITE_ID}",gtmId:"${GTM_ID}",pixelId:"${PIXEL_ID}"};window.API_ENDPOINT="https://optimizer.gomega.ai";window.TRACKING_API_ENDPOINT="https://events-api.gomega.ai";`;

  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <head>
        <meta name="mega-site-id" content={SITE_ID} />
        <script
          id="mega-tag-config"
          dangerouslySetInnerHTML={{ __html: megaTagConfig }}
        />
        <script
          id="optimizer-script"
          src="https://cdn.gomega.ai/scripts/optimizer.min.js"
          data-site-id={SITE_ID}
          async
        />
      </head>
      <body className="bg-[var(--color-bg)] text-[var(--color-text)] antialiased">
        {children}
        {/* CallTrackingMetrics — universal Mega account (never remove) */}
        <Script
          src="https://572388.tctm.co/t.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
