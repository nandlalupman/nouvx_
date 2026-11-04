import Link from "next/link";

export function Breadcrumbs({ items }: { items: { name: string; href?: string }[] }) {
  return <nav aria-label="Breadcrumb" className="section-container py-5 text-xs text-text-secondary"><ol className="flex flex-wrap items-center gap-2">
    <li><Link href="/" className="hover:text-accent">Home</Link></li>
    {items.map((item) => <li key={item.name} className="flex items-center gap-2"><span aria-hidden="true">/</span>{item.href ? <Link href={item.href} className="hover:text-accent">{item.name}</Link> : <span aria-current="page">{item.name}</span>}</li>)}
  </ol></nav>;
}
