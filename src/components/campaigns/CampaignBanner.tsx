"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight, X } from "lucide-react";
import type { Campaign } from "@/lib/supabase/types";
import { webUrl } from "@/lib/validation";

let cached: { expires: number; promise: Promise<Campaign[]> } | undefined;
function loadCampaigns() {
  if (cached && cached.expires > Date.now()) return cached.promise;
  const promise = fetch("/api/campaigns").then(async (response) => {
    if (!response.ok) throw new Error("Announcements are unavailable.");
    const body = await response.json();
    return Array.isArray(body.data) ? body.data as Campaign[] : [];
  });
  cached = { expires: Date.now() + 60000, promise };
  void promise.catch(() => { if (cached?.promise === promise) cached = undefined; });
  return promise;
}
function safeUrl(value: string | null, relative = true) {
  try { return value ? webUrl(value, relative) : undefined; }
  catch { return undefined; }
}
function storedDismissals(): string[] {
  try {
    const value: unknown = JSON.parse(localStorage.getItem("nouvx-dismissed-campaigns") || "[]");
    return Array.isArray(value) ? value.filter((id): id is string => typeof id === "string") : [];
  } catch { return []; }
}

export function CampaignBanner({ location = "banner" }: { location?: Campaign["display_location"] }) {
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [dismissed, setDismissed] = useState<string[]>([]);
  useEffect(() => {
    let mounted = true;
    void loadCampaigns().then((items) => {
      if (!mounted) return;
      setDismissed(storedDismissals());
      setCampaigns(items);
    }).catch(() => { /* Optional announcements never block the website. */ });
    return () => { mounted = false; };
  }, []);
  const dismiss = (id: string) => {
    const next = [...new Set([...storedDismissals(), ...dismissed, id])];
    setDismissed(next);
    try { localStorage.setItem("nouvx-dismissed-campaigns", JSON.stringify(next)); } catch { /* Storage may be disabled. */ }
  };
  const visible = campaigns.filter((item) => item.display_location === location && !dismissed.includes(item.id));
  if (!visible.length) return null;
  if (location === "popup") return <CampaignPopup key={visible[0].id} campaign={visible[0]} onDismiss={() => dismiss(visible[0].id)} />;
  if (location === "section") return (
    <section aria-label="NUOVX announcements" className="border-b border-border bg-slate-50 py-12">
      <div className="section-container grid gap-6 md:grid-cols-2">
        {visible.map((campaign) => (
          <article key={campaign.id} className="relative overflow-hidden rounded-xl border border-border bg-white p-6">
            <DismissButton title={campaign.title} onDismiss={() => dismiss(campaign.id)} />
            <AnnouncementContent campaign={campaign} />
          </article>
        ))}
      </div>
    </section>
  );
  return (
    <aside aria-label="Announcements" className="bg-[#111820] text-white">
      {visible.map((campaign) => (
        <div key={campaign.id} className="relative border-b border-white/10">
          <div className="section-container flex flex-wrap items-center justify-center gap-x-4 gap-y-1 py-3 pr-14 text-sm">
            {campaign.badge_text && <span className="text-xs font-semibold text-teal-200">{campaign.badge_text}</span>}
            <p className="text-center"><strong>{campaign.title}</strong>{campaign.description && <span className="ml-2 text-slate-300">{campaign.description}</span>}</p>
            {safeUrl(campaign.link_url) && <a href={safeUrl(campaign.link_url)} className="inline-flex min-h-8 items-center gap-1 font-semibold text-teal-200 hover:underline">{campaign.link_text || "Learn more"}<ArrowRight size={14} aria-hidden="true" /></a>}
            <DismissButton title={campaign.title} onDismiss={() => dismiss(campaign.id)} />
          </div>
        </div>
      ))}
    </aside>
  );
}

function DismissButton({ title, onDismiss }: { title: string; onDismiss: () => void }) {
  return <button type="button" onClick={onDismiss} aria-label={`Dismiss ${title}`} className="absolute right-2 top-2 flex h-9 w-9 items-center justify-center rounded-md text-slate-400 hover:bg-slate-500/15 hover:text-teal-500"><X size={17} aria-hidden="true" /></button>;
}
function AnnouncementContent({ campaign }: { campaign: Campaign }) {
  const image = safeUrl(campaign.image_url, false);
  const href = safeUrl(campaign.link_url);
  return <>
    {image && <Image src={image} unoptimized width={640} height={320} alt="" className="mb-5 h-44 w-full rounded-lg object-cover" />}
    {campaign.badge_text && <p className="mb-2 pr-8 text-xs font-semibold uppercase tracking-wide text-teal-700">{campaign.badge_text}</p>}
    <h2 className="pr-7 text-xl font-semibold text-slate-900">{campaign.title}</h2>
    {campaign.description && <p className="mt-3 text-sm leading-relaxed text-slate-600">{campaign.description}</p>}
    {href && <a href={href} className="mt-5 inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-teal-800 hover:underline">{campaign.link_text || "Learn more"}<ArrowRight size={16} aria-hidden="true" /></a>}
  </>;
}
function CampaignPopup({ campaign, onDismiss }: { campaign: Campaign; onDismiss: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const element = dialog.current;
    element?.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { element?.close(); document.body.style.overflow = previous; };
  }, []);
  return <dialog ref={dialog} onCancel={onDismiss} aria-label={campaign.title} className="relative m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-lg overflow-y-auto rounded-xl border border-border bg-white p-7 shadow-xl backdrop:bg-black/60">
    <DismissButton title={campaign.title} onDismiss={onDismiss} />
    <AnnouncementContent campaign={campaign} />
  </dialog>;
}

export default CampaignBanner;
