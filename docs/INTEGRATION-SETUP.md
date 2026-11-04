# NUOVX website integration settings

Prepared 4 November 2026 against the owner's original settings export. The company details, SEO title and description, and newly supplied phone number are configured. Account-backed integrations are implemented but remain inactive until real account values are added. No social account, Analytics property, or reCAPTCHA key has been created.

## Existing company settings

Company: NUOVX. Website: https://www.nuovx.com/. Tagline: Engineering the Future with AI & Computer Vision. Email: info@nuovx.com. Phone: +91 95096 98089. Location: Jaipur, Rajasthan, India. The website is active, matching `maintenance_mode=0`.

The homepage title is `NUOVX | AI, Computer Vision & Deep Tech Development`. Its description is `NUOVX builds cutting-edge Artificial Intelligence, Computer Vision, and emerging technology solutions for enterprises worldwide.` The original keywords are restored: AI development, computer vision, machine learning, deep tech, NUOVX.

The export names old `assets/images/logo.svg` and `assets/images/favicon.svg` paths but does not include those files. The current site's existing NUOVX logo variants and branded `/icon.svg` are retained. This export is a reference for settings, not a database backup or executable migration.

## Social profiles

Use the company's own accounts. The owner must create or sign in to the profiles, complete any verification and accept the providers' terms. Do not link a guessed handle or create a personal identity for the company.

| Original setting | Environment setting | Current state |
| --- | --- | --- |
| facebook_url | NEXT_PUBLIC_FACEBOOK_URL | Awaiting owner profile URL |
| twitter_url | NEXT_PUBLIC_TWITTER_URL | Awaiting owner X or Twitter profile URL |
| linkedin_url | NEXT_PUBLIC_LINKEDIN_URL | Awaiting owner company page URL |
| instagram_url | NEXT_PUBLIC_INSTAGRAM_URL | Awaiting owner profile URL |
| youtube_url | NEXT_PUBLIC_YOUTUBE_URL | Awaiting owner channel URL |

Valid HTTPS URLs appear in the footer and Organization `sameAs` structured data after a rebuild. Empty or invalid values produce no link. Platform home pages, credential-bearing URLs and URLs on unrelated hosts are rejected.

## Google Analytics

1. Sign in to the company-owned Google account at https://analytics.google.com/ and create or select the NUOVX Analytics account and GA4 property. Select the business's reporting timezone and currency; for the supplied location, use India time and INR unless the owner requires otherwise.
2. Create a web data stream for `https://www.nuovx.com/`. Copy its GA4 measurement ID into `NEXT_PUBLIC_GA_MEASUREMENT_ID` in the existing Vercel project. The ID starts with `G-`; it is not a Tag Manager `GTM-` ID.
3. Disable Enhanced Measurement for this stream. The site sends its own public-page views after consent. Automatic history pageviews would duplicate those events; automatic form interactions are deliberately excluded.
4. Rebuild and deploy. Without a valid ID, the site loads no Analytics script or consent prompt. With a valid ID, visitors can allow or decline analytics and later change their choice using Analytics preferences. Ad consent remains denied. Admin pages are excluded, and manual pageview URLs omit query strings, fragments and referrer details.
5. Review the company's privacy notice before activation. Verify in the property's Realtime report using a consenting test visit, then verify that declining prevents the tag from loading. Account-level collection settings must also be checked before launch.

Google's setup and implementation references: https://support.google.com/analytics/answer/9304153, https://developers.google.com/analytics/devguides/collection/ga4/views, and https://developers.google.com/tag-platform/security/guides/consent.

## Google reCAPTCHA

1. Sign in with the company-owned Google account at https://www.google.com/recaptcha/admin/create. Register a reCAPTCHA v3 score-based site for `nuovx.com` and `www.nuovx.com`. Complete any required Google Cloud project setup under the owner's account. This implementation uses the v3 `siteverify` API, not Enterprise assessment credentials or a v2 checkbox.
2. Set `NEXT_PUBLIC_RECAPTCHA_SITE_KEY` to the public site key and `RECAPTCHA_SECRET_KEY` to its matching secret in the existing Vercel project. Keep the secret server-only; do not paste it into the shared settings document or commit it. Configure both values together or leave both blank.
3. Rebuild and deploy. Contact, career and newsletter forms request a fresh token at submission time. The server verifies the token with Google before inserting any record, including its action, hostname, score of at least 0.5 and timestamp. Missing tokens are rejected. An incomplete configuration or unavailable verifier returns an error rather than bypassing verification.
4. Review the site's scores in the owner's console. The initial threshold needs evaluation against genuine traffic. Development permits localhost; production permits only the site's canonical and apex hostnames. Use separate development keys if needed and register appropriate domains with Google.
5. Verify each form with the real keys after activation. Keep the reCAPTCHA badge visible and check that expired, wrong-action and invalid tokens cannot submit. No successful production form submission has been created by the automated crawler.

Google verification references: https://developers.google.com/recaptcha/docs/v3 and https://developers.google.com/recaptcha/docs/verify.

## Apply and verify settings

Use `.env.example` as a list of variable names. Preserve the existing Supabase values and database. Set actual values privately in the existing Vercel project's correct environment; all `NEXT_PUBLIC_` changes require a new build. Do not copy development test IDs or simulated keys to production.

Run `npm test`, `npm run lint -- --max-warnings=0`, `npm run build`, then serve the production build and run `npm run verify:site`. Check mobile and desktop forms, configured social links, consent choices, Organization structured data, and the official production hostname after publishing. Tests with mocked Google responses verify integration behavior; they do not prove that an actual account or key is active.
