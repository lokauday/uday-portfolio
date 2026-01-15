import type { Metadata } from "next";
import { JsonLd, getBreadcrumbJsonLd } from "@/components/json-ld";
import { profile } from "@/data/profile";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  title: "Projects",
  description: "Case studies highlighting network engineering, security, and cloud networking work.",
  alternates: {
    canonical: `${siteUrl}/projects`,
  },
  openGraph: {
    title: `${profile.personal.name} Projects`,
    description: profile.personal.summary,
    url: `${siteUrl}/projects`,
    images: [`${siteUrl}/api/og?title=${encodeURIComponent(`${profile.personal.name} Projects`)}`],
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.personal.name} Projects`,
    description: profile.personal.summary,
    images: [`${siteUrl}/api/og?title=${encodeURIComponent(`${profile.personal.name} Projects`)}`],
  },
};

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: "Home", url: siteUrl },
    { name: "Projects", url: `${siteUrl}/projects` },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />
      {children}
    </>
  );
}
