import { siteUrl, companyDescription, coreServices } from "@/lib/site";
import { services } from "@/lib/services";

export function GET() {
  const lines = ["# NUOVX", "", `> ${companyDescription}`, "", `Official website: ${siteUrl.href}`, "", coreServices, "", "## Company", ...["/", "/about", "/services", "/contact", "/careers"].map((path) => `- [${path === "/" ? "Home" : path.slice(1)}](${new URL(path, siteUrl).href})`), "", "## Services", ...services.map((service) => `- [${service.name}](${new URL(`/services/${service.slug}`, siteUrl).href}): ${service.description}`), "", "## Context", "Service applications are illustrative, not claims of completed customer projects. The operations dashboard uses demonstration data. This file is an optional navigation aid, not a promise of search rankings or AI citations.", ""];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
