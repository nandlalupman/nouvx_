"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, X } from "lucide-react";
import { NuovxLogo } from "@/components/ui";
import { CampaignBanner } from "@/components/campaigns/CampaignBanner";

const links = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Systems", href: "/#systems" },
  { label: "Architecture", href: "/#architecture" },
  { label: "Careers", href: "/careers" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onDesktop = () => { if (desktop.matches) setOpen(false); };
    document.addEventListener("keydown", onEscape);
    desktop.addEventListener("change", onDesktop);
    return () => {
      document.removeEventListener("keydown", onEscape);
      desktop.removeEventListener("change", onDesktop);
    };
  }, [open]);

  return (
    <div className="sticky top-0 z-50">
      <a href="#main-content" className="skip-link">Skip to content</a>
      <header className="border-b border-[#e5e7eb] bg-white">
        <div className="mx-auto flex h-[68px] max-w-[1400px] items-center justify-between gap-4 px-5 md:px-8 xl:px-[60px]">
          <Link href="/" aria-label="NUOVX home" onNavigate={() => setOpen(false)}>
            <NuovxLogo variant="light" size="sm" showTagline={false} />
          </Link>
          <nav aria-label="Main navigation" className="hidden items-center gap-7 lg:flex">
            {links.map((link) => <Link key={link.label} href={link.href} aria-current={pathname === link.href || pathname.startsWith(`${link.href}/`) ? "page" : undefined}
              className="py-2 text-sm font-normal text-[#42464b] hover:text-black hover:underline hover:underline-offset-8 aria-[current=page]:text-black">{link.label}</Link>)}
          </nav>
          <div className="flex items-center gap-2 sm:gap-4">
            <Link href="/contact" onNavigate={() => setOpen(false)} className="inline-flex min-h-10 items-center gap-2 whitespace-nowrap rounded-sm bg-[#171b20] px-3 text-xs font-semibold text-white transition-colors hover:bg-[#343b42] sm:px-5 sm:text-sm">
              Contact us <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <button ref={toggleRef} type="button" aria-label={open ? "Close navigation" : "Open navigation"}
              aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}
              className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#e8e1d8] bg-white text-[#29241f] lg:hidden">
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
        <nav id="mobile-navigation" aria-label="Mobile navigation" hidden={!open} className="border-t border-[#e5e7eb] bg-white lg:hidden">
          <div className="section-container grid gap-1 py-4">
            {links.map((link) => <Link key={link.label} href={link.href} onClick={() => setOpen(false)}
              aria-current={pathname === link.href ? "page" : undefined}
              className="flex min-h-12 items-center justify-between rounded-lg px-3 text-sm text-[#51483e] hover:bg-[#f4eee5] aria-[current=page]:bg-[#f4eee5]">
              {link.label}<ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>)}
          </div>
        </nav>
      </header>
      <CampaignBanner />
      <CampaignBanner location="popup" />
    </div>
  );
}
