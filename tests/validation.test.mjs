import test from "node:test";
import assert from "node:assert/strict";
import { contactFields, applicationFields, newsletterFields, pagination, webUrl, enumField, uuidField, campaignFields, ValidationError } from "../src/lib/validation.ts";

const contact = { full_name: "  Alex  ", email: " ALEX@example.com ", company: " Example ", requirements: " A robotics project " };
const application = { job_id: "robotics", job_title: "Engineer", full_name: "Alex", email: "alex@example.com", profile_url: "https://github.com/example" };

test("contact fields are trimmed, normalized, and receive documented defaults", () => {
  const fields = contactFields(contact);
  assert.equal(fields.full_name, "Alex");
  assert.equal(fields.email, "alex@example.com");
  assert.equal(fields.company, "Example");
  assert.equal(fields.requirements, "A robotics project");
  assert.equal(fields.focus_area, "Full-Stack Physical AI Platform");
});
test("forms reject JSON primitives, arrays, empty objects and blank required fields", () => {
  for (const value of [null, [], "text", 12, {}, { ...contact, full_name: "  " }, { ...contact, company: false }]) assert.throws(() => contactFields(value), ValidationError);
});
test("forms reject malformed email addresses and oversized free text", () => {
  for (const email of ["a@b", "a@@b.com", "a b@example.com", 15]) assert.throws(() => contactFields({ ...contact, email }), ValidationError);
  assert.throws(() => contactFields({ ...contact, requirements: "x".repeat(8001) }), ValidationError);
});
test("application profiles accept web addresses and reject executable or credential-bearing URLs", () => {
  assert.equal(applicationFields(application).profile_url, application.profile_url);
  for (const profile_url of ["javascript:alert(1)", "data:text/html,hello", "ftp://example.com", "https://user:pass@example.com", "//example.com"]) assert.throws(() => applicationFields({ ...application, profile_url }), ValidationError);
});
test("newsletter validates email types and source length", () => {
  assert.deepEqual(newsletterFields({ email: " A@example.com " }), { email: "a@example.com", source: "website" });
  assert.throws(() => newsletterFields({ email: { value: "a@example.com" } }), ValidationError);
  assert.throws(() => newsletterFields({ email: "a@example.com", source: "x".repeat(81) }), ValidationError);
});
test("pagination rejects negative, fractional, invalid and excessive ranges", () => {
  assert.deepEqual(pagination(new URLSearchParams("page=2&limit=50")), { page: 2, limit: 50, offset: 50 });
  for (const query of ["page=-1", "page=0", "page=1.5", "page=NaN", "limit=0", "limit=201", "limit=Infinity"]) assert.throws(() => pagination(new URLSearchParams(query)), ValidationError);
});
test("campaign destinations cannot inject schemes, protocol-relative URLs or backslashes", () => {
  assert.equal(webUrl("/contact", true), "/contact");
  assert.equal(webUrl("https://example.com/path", true), "https://example.com/path");
  for (const url of ["//evil.example", "/\\evil.example", "javascript:alert(1)", "https://example.com\n"]) assert.throws(() => webUrl(url, true), ValidationError);
});
test("status and record id validation are explicit", () => {
  assert.equal(enumField("new", ["new", "closed"]), "new");
  assert.throws(() => enumField("unexpected", ["new", "closed"]), ValidationError);
  assert.equal(uuidField("123e4567-e89b-12d3-a456-426614174000"), "123e4567-e89b-12d3-a456-426614174000");
  assert.throws(() => uuidField("arbitrary-id"), ValidationError);
});

test("campaign edits only accept supported fields and safe URLs", () => {
  assert.deepEqual(campaignFields({ is_active: false, created_at: "injected" }, true), { is_active: false });
  assert.throws(() => campaignFields({ created_at: "injected" }, true), ValidationError);
  assert.throws(() => campaignFields({ title: "News", link_url: "javascript:alert(1)" }), ValidationError);
  assert.throws(() => campaignFields({ title: "News", display_location: "invalid" }), ValidationError);
  assert.throws(() => campaignFields({ title: "News", is_active: "false" }), ValidationError);
});
test("campaign dates must be valid and ordered", () => {
  assert.throws(() => campaignFields({ title: "News", start_date: "invalid" }), ValidationError);
  assert.throws(() => campaignFields({ title: "News", start_date: "2026-11-02", end_date: "2026-11-01" }), ValidationError);
  assert.equal(campaignFields({ title: "News", link_url: "/contact" }).link_url, "/contact");
});
