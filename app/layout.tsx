import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { QuickActions } from "@/components/quick-actions";
import { Providers } from "@/components/providers";
import { profile } from "@/data/profile";
import { JsonLd, getPersonJsonLd, getWebsiteJsonLd } from "@/components/json-ld";
import Script from "next/script";
import { Analytics } from "@/components/analytics";
import { CommandPalette } from "@/components/command-palette";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
const ogImageUrl = `${siteUrl}/api/og?title=${encodeURIComponent(profile.personal.name)}`;

export const metadata: Metadata = {
  title: {
    default: `${profile.personal.name} - ${profile.personal.title}`,
    template: `%s | ${profile.personal.name}`,
  },
  description: profile.personal.summary,
  keywords: [
    "Network Engineer",
    "Cisco",
    "AWS",
    "Network Security",
    "Routing",
    "Switching",
    "Data Center",
    "Cloud Networking",
  ],
  authors: [{ name: profile.personal.name }],
  creator: profile.personal.name,
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    title: `${profile.personal.name} - Network Engineer`,
    description: profile.personal.summary,
    siteName: profile.personal.name,
    images: [
      {
        url: ogImageUrl,
        width: 1200,
        height: 630,
        alt: profile.personal.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.personal.name} - Network Engineer`,
    description: profile.personal.summary,
    images: [ogImageUrl],
  },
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
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personJsonLd = getPersonJsonLd(siteUrl);
  const websiteJsonLd = getWebsiteJsonLd(siteUrl);
  const gaId = process.env.NEXT_PUBLIC_GA_ID;
  const plausibleDomain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;

  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${playfair.variable} font-sans antialiased min-h-screen bg-background text-foreground`}
        style={{
          fontFamily: "var(--font-inter), system-ui, sans-serif",
        }}
      >
        <Providers>
          <JsonLd data={personJsonLd} />
          <JsonLd data={websiteJsonLd} />
          {gaId ? (
            <>
              <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
              <Script id="ga-init" strategy="afterInteractive">
                {`
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', '${gaId}', { page_path: window.location.pathname });
                `}
              </Script>
            </>
          ) : null}
          {plausibleDomain ? (
            <Script
              src="https://plausible.io/js/script.js"
              data-domain={plausibleDomain}
              strategy="afterInteractive"
            />
          ) : null}
          <Analytics />
          <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
            <QuickActions />
            <CommandPalette />
          </div>
        </Providers>
      </body>
    </html>
  );
}