import Link from "next/link";
import { SiteHeader } from "@/components/navigation/SiteHeader";
import { Footer } from "@/components/footer/Footer";

export const metadata = {
  title: "Page Not Found | NUOVX",
  description: "The requested page could not be found. Explore NUOVX engineering services or return to the homepage.",
  alternates: { canonical: null },
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return <><SiteHeader /><main id="main-content" tabIndex={-1} className="section-container py-24 min-h-[55vh]"><p className="text-accent font-mono mb-4">404 · PAGE NOT FOUND</p><h1 className="font-display font-bold text-4xl mb-5">This page could not be found.</h1><p className="text-text-secondary mb-8">Explore NUOVX engineering services or return to the homepage.</p><div className="flex flex-wrap gap-5"><Link href="/" className="font-semibold underline underline-offset-4">NUOVX home</Link><Link href="/services" className="font-semibold underline underline-offset-4">Explore services</Link></div></main><Footer /></>;
}
