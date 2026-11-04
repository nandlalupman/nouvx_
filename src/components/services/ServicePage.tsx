import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/navigation/SiteHeader";
import { Breadcrumbs } from "@/components/navigation/Breadcrumbs";
import { Footer } from "@/components/footer/Footer";
import { JsonLd } from "@/components/seo/JsonLd";
import { getService } from "@/lib/services";
import { pageGraph, organization } from "@/lib/seo";
import { siteUrl } from "@/lib/site";

export default function ServicePage({ slug }: { slug: string }) {
  const service = getService(slug);
  if (!service) notFound();
  const path = `/services/${service.slug}`;
  return <div className="min-h-screen bg-white text-text-primary">
    <SiteHeader />
    <main id="main-content" tabIndex={-1}>
      <JsonLd data={pageGraph(path, service.name, service.description, [{ name: "Services", path: "/services" }], [{ "@type": "Service", "@id": `${new URL(path, siteUrl).href}#service`, name: service.name, description: service.description, serviceType: service.name, url: new URL(path, siteUrl).href, provider: { "@id": organization["@id"] } }])} />
      <Breadcrumbs items={[{ name: "Services", href: "/services" }, { name: service.name }]} />
      <section className="border-b border-border py-14 lg:py-20">
        <div className="section-container max-w-5xl">
          <p className="mb-5 text-xs font-mono uppercase tracking-widest text-accent">NUOVX Engineering Services</p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight max-w-4xl">{service.name}</h1>
          <p className="text-lg leading-relaxed text-text-secondary mt-7 max-w-3xl">{service.introduction}</p>
          <Link href="/contact" className="inline-flex mt-8 rounded-xl bg-[#b45309] px-6 py-3 font-semibold text-white hover:bg-[#92400e]">Discuss your {service.shortName.toLowerCase()} project →</Link>
        </div>
      </section>
      <div className="section-container max-w-5xl py-16 space-y-14">
        <section><h2 className="font-display text-2xl sm:text-3xl font-bold mb-5">What does {service.shortName} do?</h2><p className="text-text-secondary leading-relaxed max-w-3xl">{service.explanation}</p></section>
        <div className="grid md:grid-cols-2 gap-8">
          <section className="p-7 rounded-2xl border border-border bg-bg-secondary"><h2 className="font-display text-2xl font-bold mb-5">Potential business applications</h2><ul className="list-disc pl-5 space-y-4 text-text-secondary leading-relaxed">{service.applications.map((item) => <li key={item}>{item}</li>)}</ul><p className="text-xs text-text-muted mt-6">Illustrative applications; suitability depends on your data, systems, and requirements.</p></section>
          <section className="p-7 rounded-2xl border border-border"><h2 className="font-display text-2xl font-bold mb-5">Technical scope</h2><ul className="list-disc pl-5 space-y-4 text-text-secondary leading-relaxed">{service.capabilities.map((item) => <li key={item}>{item}</li>)}</ul></section>
        </div>
        <section><h2 className="font-display text-2xl sm:text-3xl font-bold mb-5">Planning a reliable implementation</h2><p className="text-text-secondary leading-relaxed max-w-3xl">{service.considerations}</p></section>
        <section><h2 className="font-display text-2xl sm:text-3xl font-bold mb-5">Related services</h2><div className="grid sm:grid-cols-3 gap-4">{service.related.map((slug) => { const related = getService(slug)!; return <Link key={slug} href={`/services/${slug}`} className="rounded-xl border border-border p-5 hover:border-accent transition-colors"><h3 className="font-bold mb-2">{related.name} →</h3><p className="text-sm leading-relaxed text-text-secondary">{related.description}</p></Link>; })}</div></section>
      </div>
    </main><Footer />
  </div>;
}
