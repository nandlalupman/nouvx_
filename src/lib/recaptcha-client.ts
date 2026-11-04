type Recaptcha = {
  ready: (callback: () => void) => void;
  execute: (key: string, options: { action: string }) => Promise<string>;
};
declare global { interface Window { grecaptcha?: Recaptcha } }

let scriptPromise: Promise<void> | undefined;

function loadRecaptcha(key: string) {
  if (window.grecaptcha) return Promise.resolve();
  if (scriptPromise) return scriptPromise;
  scriptPromise = new Promise<void>((resolve, reject) => {
    const script = document.createElement("script");
    const fail = () => { clearTimeout(timer); script.remove(); scriptPromise = undefined; reject(new Error("Could not load spam protection. Please try again or contact us directly.")); };
    const timer = setTimeout(fail, 15000);
    script.src = `https://www.google.com/recaptcha/api.js?render=${encodeURIComponent(key)}`;
    script.async = true;
    script.onload = () => { clearTimeout(timer); resolve(); };
    script.onerror = fail;
    document.head.appendChild(script);
  });
  return scriptPromise;
}

export async function getRecaptchaToken(action: "contact" | "careers" | "newsletter") {
  const key = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY?.trim();
  if (!key) return undefined;
  await loadRecaptcha(key);
  return new Promise<string>((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error("Spam protection timed out. Please try again.")), 15000);
    const api = window.grecaptcha;
    if (!api) { clearTimeout(timer); reject(new Error("Spam protection is unavailable. Please try again.")); return; }
    api.ready(() => {
      api.execute(key, { action }).then(token => {
        clearTimeout(timer);
        if (!token) reject(new Error("Please verify your submission and try again."));
        else resolve(token);
      }).catch(() => { clearTimeout(timer); reject(new Error("Spam protection failed. Please try again.")); });
    });
  });
}
