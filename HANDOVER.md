# Garden Route Digital: website handover

## Brand and copy
- Brand: "Garden Route Digital" only. Do not use "GRD", "GR-Digital", or R&S / Ruan's names in copy.
- Voice: "we". No personal name in copy.
- Contact: g.routedigital@gmail.com. WhatsApp: https://wa.me/27822090343.
- Positioning: "Based in the Garden Route. Clients anywhere in South Africa."

## Pricing (unchanged)
- Starter: R500 once-off + R120/mo (2 pages).
- Standard: R750 + R150/mo (3 pages).
- Growth: R1,000 + R180/mo (4 pages).
- Fine print: "Once-off build fee plus monthly care."
- All packages include "Basic SEO & indexing submission".

## Page layout
- Home: Hero, HomePackages (packages, then add-ons), Process, Work, About, FAQ, Contact.
- Home add-ons ("ADD-ONS", "Extras for Any Package."): expandable cards for Extra Pages, Google Business Profile, Content Writing. Each has priced sub-items and a "Get a Quote" link to /services#extra-pages, #google-business-profile, or #content-writing.
- /services: Pricing, ContentPlans, Services (content writing and GBP only), FAQ, Contact.
- Website Design, Website Improvements and Ongoing Care are build steps, not services. They appear in Process only.

## Enquiry form
- Front end: `packages/web/src/web/pages/studio.tsx` (QuoteForm) calls `client.enquiries.submit`.
- Server: `packages/web/src/api/routes/enquiries.ts` validates input and emails it to g.routedigital@gmail.com with the sender as Reply-To. Nothing is stored. No database is used.
- Email: `packages/web/src/api/services/email.ts` sends through Gmail with nodemailer. It needs `GMAIL_ADDRESS` and `GMAIL_APP_PASSWORD` in `.env`.
- Privacy page says enquiries are emailed and not stored on the website.
- Gmail login verified with nodemailer `verify()`. No test email has been sent yet.

## Environment (.env, gitignored, never commit)
- GMAIL_ADDRESS=g.routedigital@gmail.com
- GMAIL_APP_PASSWORD=<Google app password, 16 characters, no spaces>

## Open items
- Revoke every Google app password that was shared in chat, and create a new one. Put the new one only in `.env`. Change the Google account password too.
- Send one real enquiry end to end and confirm it arrives at g.routedigital@gmail.com.
- Before going live on a domain: optionally switch email to Resend with a verified domain address (EMAIL_FROM), and add the final privacy and terms review.
- Schedule: weekly reminder (Sun 09:00 Africa/Johannesburg) to finish domain and email setup. Cancel it once the domain is live.

## Commands
- Install: `bun install`
- Dev: `bun run dev` (site on port 4200)
- Lint: `bun run lint`
- Web build: `bun run build:web`
- Type check: `cd packages/web && npx tsc --noEmit`
