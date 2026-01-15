import { profile } from "@/data/profile";

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function getPersonJsonLd(baseUrl: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.personal.name,
    jobTitle: profile.personal.title,
    url: baseUrl,
    email: profile.personal.email,
    sameAs: [
      profile.personal.linkedin,
      profile.personal.github,
      profile.personal.website,
    ].filter(Boolean),
  };
}

export function getWebsiteJsonLd(baseUrl: string) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: profile.personal.name,
    url: baseUrl,
    description: profile.personal.summary,
  };
}

export function getBreadcrumbJsonLd(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
