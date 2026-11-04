export function analyticsMeasurementId(value: string | undefined) {
  const id = value?.trim() ?? "";
  return /^G-[A-Z0-9]{4,20}$/.test(id) ? id : null;
}

export function socialProfile(value: string | undefined, hosts: readonly string[]) {
  if (!value?.trim()) return null;
  try {
    const url = new URL(value.trim());
    if (url.protocol !== "https:" || url.username || url.password || url.port || !hosts.includes(url.hostname)) return null;
    if (url.pathname === "/" || /^\/(login|signin|signup|share|intent|accounts)(\/|$)/i.test(url.pathname)) return null;
    return url.href;
  } catch {
    return null;
  }
}
