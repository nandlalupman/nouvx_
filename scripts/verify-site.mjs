import assert from "node:assert/strict";
import { services } from "../src/lib/services.ts";
import { siteUrl } from "../src/lib/site.ts";

// Read-only crawl plus invalid form requests: never inserts production submissions.
const base = process.argv[2] || "http://localhost:3000";
const paths = ["/", "/about", "/services", "/careers", "/contact", ...services.map(({ slug }) => `/services/${slug}`)];
const pages = new Map();
const titles = new Set();
const descriptions = new Set();
const decode = (text) => text.replaceAll("&amp;", "&").replaceAll("&quot;", '"').replaceAll("&#x27;", "'");
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w:-]+)="([^"]*)"/g)].map((m) => [m[1], decode(m[2])]));
const meta = (html, key) => [...html.matchAll(/<meta\s[^>]*>/g)].map((m) => attrs(m[0])).find((m) => m.name === key || m.property === key)?.content;
const output = [];
for (const path of paths) {
  const response = await fetch(new URL(path, base));
  assert.equal(response.status, 200, path);
  const html = await response.text();
  pages.set(path, html);
  const title = decode(html.match(/<title>([^<]+)<\/title>/)?.[1] || "");
  const description = meta(html, "description");
  assert(title && !titles.has(title), `Missing/duplicate title: ${path}`); titles.add(title);
  assert(description && !descriptions.has(description), `Missing/duplicate description: ${path}`); descriptions.add(description);
  assert.equal([...html.matchAll(/<h1[\s>]/g)].length, 1, `One H1: ${path}`);
  const canonicals = [...html.matchAll(/<link\s[^>]*>/g)].map((m) => attrs(m[0])).filter((m) => m.rel === "canonical");
  assert.deepEqual(canonicals.map((c) => new URL(c.href).href), [new URL(path, siteUrl).href], `Canonical: ${path}`);
  assert(!meta(html, "robots")?.includes("noindex"), `Indexable: ${path}`);
  assert.equal(new URL(meta(html, "og:url")).href, new URL(path, siteUrl).href);
  assert.equal(meta(html, "og:title"), title);
  assert.equal(meta(html, "twitter:title"), title);
  assert.equal(meta(html, "twitter:description"), description);
  const schemas = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
  assert.equal(schemas.length, 1, `One page graph: ${path}`);
  const graph = schemas[0]["@graph"];
  assert(graph.some((n) => n["@type"] === "Organization" && n.name === "NUOVX"));
  assert(graph.some((n) => n["@type"] === "WebPage" && n.url === new URL(path, siteUrl).href));
  if (path !== "/") assert(graph.some((n) => n["@type"] === "BreadcrumbList"));
  if (path.startsWith("/services/")) assert(graph.some((n) => n["@type"] === "Service"));
  for (const tag of html.matchAll(/<img\s[^>]*>/g)) assert(Object.hasOwn(attrs(tag[0]), "alt"), `Missing image alt: ${path}`);
  output.push({ path, title, descriptionLength: description.length, schema: graph.map((n) => n["@type"]) });
}
let links = 0;
for (const [path, html] of pages) {
  for (const tag of html.matchAll(/<a\s[^>]*>/g)) {
    const href = attrs(tag[0]).href;
    if (!href || /^(mailto:|tel:)/.test(href)) continue;
    const url = new URL(href, new URL(path, base));
    if (url.origin !== new URL(base).origin) continue;
    assert(pages.has(url.pathname), `Broken/uncrawled link ${path} -> ${href}`);
    if (url.hash) assert(pages.get(url.pathname).includes(`id="${decodeURIComponent(url.hash.slice(1))}"`), `Missing anchor ${path} -> ${href}`);
    links++;
  }
}
const sitemap = await (await fetch(`${base}/sitemap.xml`)).text();
assert.deepEqual([...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]).sort(), paths.map((p) => new URL(p, siteUrl).href).sort());
const robots = await (await fetch(`${base}/robots.txt`)).text();
assert(robots.includes(`Sitemap: ${siteUrl.origin}/sitemap.xml`) && robots.includes("Disallow: /admin") && !robots.includes("Disallow: /\n"));
const llms = await (await fetch(`${base}/llms.txt`)).text();
assert(llms.includes("# NUOVX") && llms.includes(`${siteUrl.origin}/services/cloud-mlops`));
for (const path of ["/missing-audit-page", "/services/missing-audit-service"]) {
  const response = await fetch(`${base}${path}`);
  assert.equal(response.status, 404, `Real 404: ${path}`);
  assert((await response.text()).includes("noindex"));
}
const slash = await fetch(`${base}/services/`, { redirect: "manual" });
assert.equal(slash.status, 308);
assert.equal(new URL(slash.headers.get("location"), base).pathname, "/services");
if (new URL(base).hostname === "localhost") {
  for (const endpoint of ["contact", "careers", "newsletter"]) {
    for (const body of ["null", "[]", "{}", "{", '{"email":123}']) {
      const response = await fetch(`${base}/api/${endpoint}`, { method: "POST", headers: { "Content-Type": "application/json" }, body });
      assert.equal(response.status, 400, `${endpoint}: invalid input`);
    }
    const oversized = await fetch(`${base}/api/${endpoint}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ value: "a".repeat(33000) }) });
    assert.equal(oversized.status, 413);
    const unsupported = await fetch(`${base}/api/${endpoint}`, { method: "POST", body: "text" });
    assert.equal(unsupported.status, 415);
  }
  for (const endpoint of ["contacts", "applications", "subscribers", "campaigns", "stats"]) assert.equal((await fetch(`${base}/api/admin/${endpoint}`)).status, 401);
  const login = await fetch(`${base}/admin/login`);
  assert((await login.text()).includes("noindex"));
  const admin = await fetch(`${base}/admin`, { redirect: "manual" });
  assert.equal(admin.status, 307);
  assert.equal(new URL(admin.headers.get("location"), base).pathname, "/admin/login");
}
console.log(JSON.stringify({ base, pages: output, internalLinksChecked: links, sitemap: "pass", robots: "pass", llms: "pass", statusCodes: "pass", invalidFormsAndAuth: new URL(base).hostname === "localhost" ? "pass" : "skipped on public host" }, null, 2));
