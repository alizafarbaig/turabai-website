# TurabAI website

Next.js (App Router), TypeScript, Tailwind CSS, Supabase. Works without any paid service.

## Run locally
1. Install Node.js 20.9 or newer.
2. `npm install`
3. `cp .env.example .env.local` and fill in what you have.
4. `npm run dev`, then open http://localhost:3000

## What works before any setup
All public pages, search and filters, dark/light mode, Gmail and email links. The forms prepare
an email to turabai.011@gmail.com that the visitor sends themselves.

## Needs your credentials
| Feature | What to do |
|---|---|
| Saved forms, uploads, accounts, order tracking, admin, blog CMS | Supabase (below) |
| WhatsApp buttons | `NEXT_PUBLIC_WHATSAPP_NUMBER` |
| Address in footer and schema | `NEXT_PUBLIC_BUSINESS_ADDRESS`, `_CITY` (real address only) |
| Search Console / Analytics | `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` / `NEXT_PUBLIC_GA_ID` |
| Online payments | Merchant account plus adapter code (below) |

Restart or redeploy after changing any variable.

## Supabase
1. Create a project at supabase.com.
2. SQL Editor: run `supabase/schema.sql`.
3. Project settings, API: copy the URL, anon key and service role key into the environment. Never expose the service role key.
4. Authentication: keep email confirmation on; set the Site URL to your domain.
5. Sign up at `/account`, then run the `insert into public.admins` line at the end of the SQL file. Admin is at `/admin`.

Only quotes sent while signed in appear in a customer's dashboard.
New requests are stored in the database; no email notification is sent, so check `/admin`.

## Deploy
Push to GitHub, import into a Next.js host (Vercel, Netlify or Cloudflare), add the variables,
set `NEXT_PUBLIC_SITE_URL` to the real domain. Check the host's free-tier terms: Vercel's Hobby plan is for non-commercial use.

## Editing content
- Services: `lib/services.ts`, or `/admin` (overrides by slug).
- Blog: `/admin`, or `lib/content.ts`. The three included posts are samples.
- Page titles and descriptions: `lib/seo.ts`, or `/admin` Page SEO (service and post pages use their own fields).
- FAQs, portfolio, hub pages: `lib/content.ts`. Testimonials are placeholders in `app/page.tsx`.

## Payments
No payment is active. `lib/payments.ts` holds the provider list; `/api/payments` returns 501 on POST.
To enable one: get merchant credentials, write `createCheckout` from the provider's current documentation,
add a signature-verified callback, take amounts from the database only, test in sandbox, then set `implemented: true`.
Stripe only if it supports the country your business is registered in (check stripe.com/global).

## Search Console and sitemap
1. Add your domain as a property at search.google.com/search-console.
2. DNS verification needs no code. For HTML tag verification, put the token in `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`.
3. Sitemaps: submit `sitemap.xml`.
4. URL Inspection: request indexing for the home page and key services.

## Launch checklist
- [ ] Real domain in `NEXT_PUBLIC_SITE_URL`; check canonical tags, `/sitemap.xml`, `/robots.txt`
- [ ] WhatsApp number tested on a phone
- [ ] Send one test from each form and confirm it arrives
- [ ] Test sign-up, order tracking, admin edit and file download
- [ ] Customer account cannot open admin data
- [ ] Privacy Policy and Terms reviewed
- [ ] Sample portfolio, posts and testimonial placeholders replaced or removed
- [ ] Lighthouse (mobile) run; Rich Results Test on home, one service and one post
- [ ] Analytics consent requirements checked for your visitors' countries
- [ ] Add CAPTCHA if spam appears (current rate limit is per server instance)
