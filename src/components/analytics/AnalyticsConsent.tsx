"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

type Choice = "granted" | "denied" | null;
const storageKey = "nuovx-analytics-consent-v1";
const changeEvent = "nuovx-analytics-consent";
let memoryChoice: Choice = null;
const denied = { analytics_storage: "denied", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" };

function snapshot(): Choice {
  try {
    const saved = localStorage.getItem(storageKey);
    return saved === "granted" || saved === "denied" ? saved : memoryChoice;
  } catch { return memoryChoice; }
}

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(changeEvent, callback);
  return () => { window.removeEventListener("storage", callback); window.removeEventListener(changeEvent, callback); };
}

function clearAnalyticsCookies() {
  const domains = ["", location.hostname, `.${location.hostname}`, ".nuovx.com"];
  for (const cookie of document.cookie.split(";")) {
    const name = cookie.trim().split("=")[0];
    if (!/^_ga(?:_|$)/.test(name)) continue;
    for (const domain of domains) document.cookie = `${name}=; Max-Age=0; Path=/${domain ? `; Domain=${domain}` : ""}; SameSite=Lax`;
  }
}

export function AnalyticsConsent({ measurementId }: { measurementId: string }) {
  const choice = useSyncExternalStore(subscribe, snapshot, () => null);
  const pathname = usePathname();
  const [editing, setEditing] = useState(false);
  const [ready, setReady] = useState(false);
  const privatePage = pathname === "/admin" || pathname.startsWith("/admin/");

  function choose(next: Exclude<Choice, null>) {
    memoryChoice = next;
    try { localStorage.setItem(storageKey, next); } catch { /* Respect the choice for this session if storage is blocked. */ }
    (window as unknown as Record<string, unknown>)[`ga-disable-${measurementId}`] = next !== "granted";
    window.gtag?.("consent", "update", { ...denied, analytics_storage: next });
    if (next === "denied") clearAnalyticsCookies();
    window.dispatchEvent(new Event(changeEvent));
    setEditing(false);
  }

  useEffect(() => {
    const allowed = choice === "granted" && !privatePage;
    (window as unknown as Record<string, unknown>)[`ga-disable-${measurementId}`] = !allowed;
    if (!ready) return;
    window.gtag?.("consent", "update", { ...denied, analytics_storage: allowed ? "granted" : "denied" });
    if (!allowed) return;
    window.gtag?.("event", "page_view", {
      send_to: measurementId,
      page_location: `${location.origin}${pathname}`,
      page_referrer: "",
      page_title: document.title,
    });
  }, [choice, pathname, privatePage, ready, measurementId]);

  if (privatePage) return null;

  return <>
    {choice === "granted" && <Script
      id="nuovx-google-analytics"
      src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`}
      strategy="afterInteractive"
      onReady={() => {
        window.dataLayer = window.dataLayer || [];
        window.gtag = (...args: unknown[]) => { window.dataLayer!.push(args); };
        window.gtag("consent", "default", denied);
        window.gtag("js", new Date());
        window.gtag("config", measurementId, {
          send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false,
          page_location: `${location.origin}${location.pathname}`, page_referrer: "",
        });
        setReady(true);
      }}
    />}
    {choice === null || editing ? <aside
      aria-labelledby="analytics-choice-title"
      className="fixed inset-x-4 bottom-4 z-[70] mx-auto max-w-xl rounded-xl border border-[#d5c6b6] bg-white p-5 text-[#29241f] shadow-xl sm:left-auto sm:right-6"
    >
      <h2 id="analytics-choice-title" className="text-base font-semibold">Optional website analytics</h2>
      <p className="mt-2 text-sm leading-relaxed">With your permission, we use Google Analytics to understand visits to our public pages. Form entries and admin pages are excluded. Declining keeps optional analytics off.</p>
      <div className="mt-4 flex flex-wrap gap-3">
        <button type="button" onClick={() => choose("denied")} className="min-h-11 rounded-lg border border-[#b9a997] px-4 text-sm font-semibold">Decline</button>
        <button type="button" onClick={() => choose("granted")} className="min-h-11 rounded-lg border border-[#b9a997] px-4 text-sm font-semibold">Allow analytics</button>
        {editing && <button type="button" onClick={() => setEditing(false)} className="min-h-11 px-3 text-sm underline">Close</button>}
      </div>
    </aside> : <button
      type="button" onClick={() => setEditing(true)}
      className="fixed bottom-3 left-3 z-[60] rounded-lg border border-[#d5c6b6] bg-white px-3 py-2 text-xs text-[#51483e] shadow-sm"
    >Analytics preferences</button>}
  </>;
}
