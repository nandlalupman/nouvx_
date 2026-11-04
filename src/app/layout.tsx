import type { Metadata, Viewport } from "next";
import { Outfit, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Suspense } from "react";
import { AnalyticsConsent } from "@/components/analytics/AnalyticsConsent";
import { analyticsMeasurementId } from "@/lib/integrations";
import { pageMetadata } from "@/lib/seo";
import { siteUrl, homeTitle, homeDescription, siteKeywords } from "@/lib/site";

const outfit = Outfit({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: siteUrl,
  ...pageMetadata(homeTitle, homeDescription, "/"),
  keywords: siteKeywords,
  authors: [{ name: "NUOVX" }], creator: "NUOVX", publisher: "NUOVX",
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)",  color: "#ffffff" },
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};


export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${jetbrainsMono.variable} ${plusJakarta.variable} light h-full antialiased`}
      data-theme="light"
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-white text-slate-900">
        <noscript><style>{`[style*="opacity:0"], [style*="opacity: 0"] { opacity: 1 !important; transform: none !important; }`}</style></noscript>
        {children}
        {analyticsMeasurementId(process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID) && <Suspense fallback={null}>
          <AnalyticsConsent measurementId={analyticsMeasurementId(process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID)!} />
        </Suspense>}
      </body>
    </html>
  );
}
