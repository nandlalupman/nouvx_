import type { MetadataRoute } from "next";
import { services } from "@/lib/services";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/about", "/services", "/careers", "/contact", ...services.map(({ slug }) => `/services/${slug}`)].map((path) => ({ url: new URL(path, siteUrl).href }));
}
