import Link from "next/link";
import { companyDescription } from "@/lib/site";
import { services } from "@/lib/services";

export function CompanyOverview() {
  return <section aria-labelledby="company-overview" className="border-b border-border bg-bg-secondary/60 py-14">
    <div className="section-container grid lg:grid-cols-[1fr_1.2fr] gap-10">
      <div><h2 id="company-overview" className="font-display text-2xl sm:text-3xl font-bold mb-5">Enterprise AI, from idea to operation.</h2><p className="text-text-secondary leading-relaxed">{companyDescription}</p><Link href="/about" className="inline-block mt-5 text-accent font-semibold">About NUOVX →</Link></div>
      <nav aria-label="Core engineering services" className="grid sm:grid-cols-2 gap-3">{services.map((service) => <Link key={service.slug} href={`/services/${service.slug}`} className="p-4 rounded-xl border border-border bg-white font-semibold hover:border-accent">{service.shortName} <span aria-hidden="true">→</span></Link>)}</nav>
    </div>
  </section>;
}
