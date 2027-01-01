import type { Metadata } from "next";
import { site } from "@/config/site";

type PageMeta = {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
};

export function pageMetadata({ title, description, path, keywords }: PageMeta): Metadata {
  const url = `${site.url}${path}`;
  return {
    title,
    description,
    keywords: keywords ? [...site.keywords, ...keywords] : [...site.keywords],
    alternates: { canonical: url },
    openGraph: {
      title: `${title} | ${site.name}`,
      description,
      url,
      type: "website",
      locale: site.locale,
      siteName: site.name,
      images: [
        {
          url: `${site.url}/brand/polaris-og-1200x630.png`,
          width: 1200,
          height: 630,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${site.name}`,
      description,
      images: [`${site.url}/brand/polaris-og-1200x630.png`],
    },
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${site.url}/#organization`,
    name: site.name,
    alternateName: site.legalName,
    legalName: site.legalName,
    url: site.url,
    logo: {
      "@type": "ImageObject",
      url: `${site.url}/brand/polaris-icone-512.png`,
    },
    image: `${site.url}/brand/polaris-og-1200x630.png`,
    email: site.email,
    description: site.description,
    address: {
      "@type": "PostalAddress",
      addressLocality: "São Paulo",
      addressRegion: "SP",
      addressCountry: "BR",
    },
    sameAs: [site.linkedin],
    founder: { "@id": site.personId },
    employee: {
      "@type": "Person",
      "@id": site.personId,
      name: "Filippe Revigat",
      url: "https://revigat.github.io/",
      jobTitle:
        "Especialista em Estratégia Digital, Marketing Digital e Inteligência Artificial",
    },
    knowsAbout: [
      "AI Governance",
      "AI Risk Management",
      "ISO/IEC 42001",
      "NIST AI RMF",
      "LGPD",
      "Governança de agentes de IA",
      "Engenharia de IA",
    ],
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    name: site.name,
    alternateName: site.legalName,
    url: site.url,
    inLanguage: "pt-BR",
    publisher: { "@id": `${site.url}/#organization` },
  };
}

export function serviceJsonLd(input: {
  name: string;
  description: string;
  path: string;
  serviceType: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: input.name,
    description: input.description,
    serviceType: input.serviceType,
    url: `${site.url}${input.path}`,
    areaServed: { "@type": "Country", name: "Brasil" },
    provider: { "@id": `${site.url}/#organization` },
    audience: { "@type": "BusinessAudience", name: "Empresas Enterprise" },
  };
}

export function faqJsonLd(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({
      "@type": "Question",
      name: i.q,
      acceptedAnswer: { "@type": "Answer", text: i.a },
    })),
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${site.url}${it.path}`,
    })),
  };
}

export function JsonLd({ data }: { data: object | object[] }) {
  const list = Array.isArray(data) ? data : [data];
  return (
    <>
      {list.map((d, i) => (
        <script
          key={i}
          type="application/ld+json"
          // JSON-LD precisa ser injetado como string
          dangerouslySetInnerHTML={{ __html: JSON.stringify(d).replace(/</g, "\\u003c") }}
        />
      ))}
    </>
  );
}
