type Verification = { ok: true } | { ok: false; status: 403 | 503; error: string };
type GoogleResult = { success?: boolean; score?: number; action?: string; hostname?: string; challenge_ts?: string };

export function recaptchaVerdict(result: GoogleResult, action: string, hosts: readonly string[], now = Date.now()): Verification {
  const time = typeof result.challenge_ts === "string" ? Date.parse(result.challenge_ts) : NaN;
  if (result.success !== true || typeof result.score !== "number" || !Number.isFinite(result.score) || result.score < 0.5 || result.score > 1
    || result.action !== action || !result.hostname || !hosts.includes(result.hostname)
    || !Number.isFinite(time) || now - time > 120000 || time - now > 10000) {
    return { ok: false, status: 403, error: "We could not verify this submission. Please try again or contact us directly." };
  }
  return { ok: true };
}

// Called only by server API handlers. The secret is never exposed to client code.
export async function verifyRecaptcha(token: unknown, action: string, hosts: readonly string[], options: {
  siteKey?: string; secret?: string; fetcher?: typeof fetch;
} = {}): Promise<Verification> {
  const siteKey = (options.siteKey ?? process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY ?? "").trim();
  const secret = (options.secret ?? process.env.RECAPTCHA_SECRET_KEY ?? "").trim();
  if (!siteKey && !secret) return { ok: true };
  if (!siteKey || !secret) return { ok: false, status: 503, error: "Spam protection is temporarily unavailable. Please contact us directly." };
  if (typeof token !== "string" || !token.trim() || token.length > 8192) {
    return { ok: false, status: 403, error: "Please verify your submission and try again." };
  }
  try {
    const response = await (options.fetcher ?? fetch)("https://www.google.com/recaptcha/api/siteverify", {
      method: "POST", body: new URLSearchParams({ secret, response: token }),
      signal: AbortSignal.timeout(8000), cache: "no-store",
    });
    if (!response.ok) throw new Error("Verification service unavailable");
    const result: unknown = await response.json();
    if (!result || typeof result !== "object" || Array.isArray(result)) throw new Error("Invalid verification response");
    return recaptchaVerdict(result as GoogleResult, action, hosts);
  } catch {
    return { ok: false, status: 503, error: "Spam protection is temporarily unavailable. Please try again shortly or contact us directly." };
  }
}
