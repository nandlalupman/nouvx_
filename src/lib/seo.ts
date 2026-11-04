import type { Metadata } from "next";
import { companyDescription, contactEmail, contactPhone, siteUrl, socialLinks } from "./site";

export function pageMetadata(title: string, description: string, path: string): Metadata {
  return {
    title, description, alternates: { canonical: path },
    openGraph: { type: "website", locale: "en_US", siteName: "NUOVX", title, description, url: path, images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "NUOVX — enterprise AI and deep-tech engineering" }] },
    twitter: { card: "summary_large_image", title, description, images: ["/opengraph-image"] },
  };
}

export const organization = {
  "@type": "Organization", "@id": `${siteUrl.origin}/#organization`, name: "NUOVX", url: siteUrl.href,
  description: companyDescription,
  email: contactEmail,
  telephone: contactPhone,
  ...(socialLinks.length ? { sameAs: socialLinks.map((link) => link.href) } : {}),
  address: { "@type": "PostalAddress", addressLocality: "Jaipur", addressRegion: "Rajasthan", addressCountry: "IN" },
  logo: { "@type": "ImageObject", url: new URL("/images/nuovx-logo-light.png", siteUrl).href },
  knowsAbout: ["Artificial Intelligence", "Computer Vision", "Machine Learning", "Natural Language Processing", "Robotics", "Cloud MLOps"],
};

export function pageGraph(path: string, name: string, description: string, parents: { name: string; path: string }[] = [], extra: Record<string, unknown>[] = []) {
  const url = new URL(path, siteUrl).href;
  const crumbs = [{ name: "Home", path: "/" }, ...parents, ...(path === "/" ? [] : [{ name, path }])];
  return { "@context": "https://schema.org", "@graph": [organization,
    { "@type": "WebSite", "@id": `${siteUrl.origin}/#website`, url: siteUrl.href, name: "NUOVX", publisher: { "@id": organization["@id"] }, inLanguage: "en" },
    { "@type": "WebPage", "@id": `${url}#webpage`, url, name, description, isPartOf: { "@id": `${siteUrl.origin}/#website` }, about: { "@id": organization["@id"] }, inLanguage: "en", ...(path === "/" ? {} : { breadcrumb: { "@id": `${url}#breadcrumbs` } }) },
    ...(path === "/" ? [] : [{ "@type": "BreadcrumbList", "@id": `${url}#breadcrumbs`, itemListElement: crumbs.map((crumb, index) => ({ "@type": "ListItem", position: index + 1, name: crumb.name, item: new URL(crumb.path, siteUrl).href })) }]),
    ...extra,
  ] };
}
