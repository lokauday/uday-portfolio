import type { Metadata } from "next";
import { JsonLd, getBreadcrumbJsonLd } from "@/components/json-ld";
import { profile } from "@/data/profile";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${profile.personal.name}`,
  alternates: {
    canonical: `${siteUrl}/contact`,
  },
  openGraph: {
    title: `Contact ${profile.personal.name}`,
    description: profile.personal.summary,
    url: `${siteUrl}/contact`,
    images: [`${siteUrl}/api/og?title=${encodeURIComponent(`Contact ${profile.personal.name}`)}`],
  },
  twitter: {
    card: "summary_large_image",
    title: `Contact ${profile.personal.name}`,
    description: profile.personal.summary,
    images: [`${siteUrl}/api/og?title=${encodeURIComponent(`Contact ${profile.personal.name}`)}`],
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: "Home", url: siteUrl },
    { name: "Contact", url: `${siteUrl}/contact` },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />
      {children}
    </>
  );
}
