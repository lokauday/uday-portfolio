import type { Metadata } from "next";
import { JsonLd, getBreadcrumbJsonLd } from "@/components/json-ld";
import { profile } from "@/data/profile";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  title: "Resume",
  description: `Resume for ${profile.personal.name}`,
  alternates: {
    canonical: `${siteUrl}/resume`,
  },
  openGraph: {
    title: `${profile.personal.name} Resume`,
    description: profile.personal.resumeSummary,
    url: `${siteUrl}/resume`,
    images: [`${siteUrl}/api/og?title=${encodeURIComponent(`${profile.personal.name} Resume`)}`],
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.personal.name} Resume`,
    description: profile.personal.resumeSummary,
    images: [`${siteUrl}/api/og?title=${encodeURIComponent(`${profile.personal.name} Resume`)}`],
  },
};

export default function ResumeLayout({ children }: { children: React.ReactNode }) {
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: "Home", url: siteUrl },
    { name: "Resume", url: `${siteUrl}/resume` },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />
      {children}
    </>
  );
}
