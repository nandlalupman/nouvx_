import test from "node:test";
import assert from "node:assert/strict";
import { socialProfile, analyticsMeasurementId } from "../src/lib/integrations.ts";
import { verifyRecaptcha, recaptchaVerdict } from "../src/lib/recaptcha.ts";

test("social profiles reject unsafe URLs, fake hosts and provider home pages", () => {
  const hosts = ["linkedin.com", "www.linkedin.com"];
  assert.equal(socialProfile("https://www.linkedin.com/company/nuovx", hosts), "https://www.linkedin.com/company/nuovx");
  for (const value of [undefined, "", "javascript:alert(1)", "http://linkedin.com/company/test", "https://linkedin.com.evil.test/company/test", "https://name:pass@linkedin.com/company/test", "https://linkedin.com/", "https://linkedin.com/login", "https://linkedin.com:444/company/test"]) assert.equal(socialProfile(value, hosts), null);
});

test("analytics requires a GA4 measurement ID", () => {
  assert.equal(analyticsMeasurementId(" G-ABC1234567 "), "G-ABC1234567");
  for (const value of [undefined, "", "GTM-ABC1234", "UA-1234-1", "G-<script>", "G-abc1234"]) assert.equal(analyticsMeasurementId(value), null);
});

const now = Date.now();
const valid = { success: true, score: 0.9, hostname: "www.nuovx.com", action: "contact", challenge_ts: new Date(now - 1000).toISOString() };
const hosts = ["nuovx.com", "www.nuovx.com"];

test("captcha requires the expected action, hostname, score and a fresh token", () => {
  assert.deepEqual(recaptchaVerdict(valid, "contact", hosts, now), { ok: true });
  for (const patch of [{ success: false }, { score: 0.1 }, { score: NaN }, { score: 2 }, { score: "0.9" }, { action: "newsletter" }, { hostname: "attacker.test" }, { challenge_ts: "invalid" }, { challenge_ts: new Date(now - 121000).toISOString() }, { challenge_ts: new Date(now + 20000).toISOString() }]) {
    assert.equal(recaptchaVerdict({ ...valid, ...patch }, "contact", hosts, now).status, 403);
  }
});

test("unconfigured captcha preserves forms and partial configuration fails closed", async () => {
  assert.deepEqual(await verifyRecaptcha(undefined, "contact", hosts, { siteKey: "", secret: "" }), { ok: true });
  for (const config of [{ siteKey: "public", secret: "" }, { siteKey: "", secret: "private" }]) assert.equal((await verifyRecaptcha(undefined, "contact", hosts, config)).status, 503);
  assert.equal((await verifyRecaptcha(undefined, "contact", hosts, { siteKey: "public", secret: "private" })).status, 403);
});

test("captcha verifies with Google before allowing a configured submission", async () => {
  const config = { siteKey: "public", secret: "private", fetcher: async (url, init) => {
    assert.equal(url, "https://www.google.com/recaptcha/api/siteverify");
    assert.equal(init.method, "POST");
    assert.equal(init.body.get("secret"), "private");
    assert.equal(init.body.get("response"), "token");
    assert.equal(init.cache, "no-store");
    return new Response(JSON.stringify({ ...valid, challenge_ts: new Date().toISOString() }));
  } };
  assert.deepEqual(await verifyRecaptcha("token", "contact", hosts, config), { ok: true });
  for (const fetcher of [async () => { throw new Error("Offline"); }, async () => new Response("unavailable", { status: 503 }), async () => new Response("null")]) assert.equal((await verifyRecaptcha("token", "contact", hosts, { ...config, fetcher })).status, 503);
});
