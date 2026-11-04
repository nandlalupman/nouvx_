# NUOVX website

Existing NUOVX website built with Next.js App Router, React, TypeScript, Tailwind CSS and Supabase. Production host: https://www.nuovx.com/.

## Local setup

Use Node.js 22 and npm. Run `npm ci`, then `npm run dev` and open http://localhost:3000.

Create a private `.env.local` with the existing deployment's values:

```dotenv
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-public-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-server-only-service-role-key
```

Never expose the service-role key through a `NEXT_PUBLIC_` variable or commit private environment files. Public pages build without database credentials; forms, campaigns and admin functionality require configured Supabase. Review `supabase-schema.sql` before initializing a new database. Do not rerun initialization against existing production data. Provision admin users deliberately and disable public signup: the current database policies authorize authenticated users for admin operations.

## Checks

```bash
npm test
npm run lint -- --max-warnings=0
npm run build
npm start
npm run verify:site
```

The last command expects a running site at localhost:3000 and checks rendered SEO plus invalid-input/auth behavior. Pass a public URL with `npm run verify:site -- https://www.nuovx.com` for a read-only public crawl; mutation tests run only on localhost. Valid contact, newsletter and career submissions are never created by the crawler.

## Content and deployment

Company identity and the existing canonical domain live in `src/lib/site.ts`; service content lives in `src/lib/services.ts`. Preserve the existing public routes and section anchors when editing. Metadata, structured data and the sitemap share the same canonical origin.

Keep the existing GitHub-to-Vercel project connection and environment settings. A main-branch push can trigger production deployment. Check the exact commit's build and the official domain after publishing; do not assume a successful push means a successful deployment.

See [the implementation and validation report](docs/SEO-IMPLEMENTATION.md) for scope, verification status, remaining external checks and Search Console follow-up.

See [integration setup](docs/INTEGRATION-SETUP.md) and `.env.example` for optional company social profiles, consent-based GA4 analytics and reCAPTCHA v3. These stay inactive while their account values are blank. Configure matching reCAPTCHA public and secret keys together; the secret must remain server-only. Changing public values requires a rebuild. No third-party accounts or credentials are created by installing the website.
