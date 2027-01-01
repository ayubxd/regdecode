# RegDecode — regdecode.site

Modern, light-theme Next.js site for UK vehicle history checks by registration
number. Same UI/design as RegXtract (per Sam, 31 Dec 2026), rebranded as
RegDecode for regdecode.site. RegXtract itself is untouched.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build check
npm start
```

## Pages

- `/` — hero with UK plate input, what-we-check, how it works, pricing, FAQ
- `/check?reg=AB12CDE` — free preview: locked report contents for that reg
- `/sample-report` — full fictional sample report layout
- `/pricing`, `/faq`, `/contact`, `/terms`, `/privacy`
- `/thank-you` — order confirmed + auto report download (noindex)

## Before launch (Sam's decisions)

1. **Checkout** — Payoneer payment-request link (given by Sam 1 Jan 2027),
   set in `lib/config.ts`; site price £59. Read-only check that day:
   payee "Epicvin pro", item "Digital report", total £59.99 GBP, due
   6 Jan 2027, no single-use statement; same link as EpicVin Pro.
   Freemius removed for now (previous: product 40149 / plan 91541,
   £58.00) — restore when Sam says so. Buy Now emails the entry form
   first, then redirects to this checkout. Payoneer has no
   auto-redirect to https://regdecode.site/thank-you.
2. **Contact email** — defaults to `support@regdecode.site` (mailbox not
   verified); override with `NEXT_PUBLIC_CONTACT_EMAIL`.
3. **Order-entry email** — like RegXtract: `/api/order` emails REG + modal
   form (model, year, customer email, policy accepted, UK time; Reply-To =
   customer) to `NOTIFY_EMAIL_TO` via Gmail SMTP, subject
   "New RegDecode order — {REG} ({model}, {year})". Set `GMAIL_USER`,
   `GMAIL_APP_PASSWORD`, `NOTIFY_EMAIL_TO` in the RegDecode Vercel project
   (same values as RegXtract; see `.env.example`). Never commit secret
   values. Until env vars are set, Buy Now returns an error and does not
   redirect to checkout.
4. **Report PDF branding** — `/thank-you` auto-download reuses the EpicVin
   report API with `brandName: "RegDecode"`. That API currently only has
   RegXtract / Vehicle Check / EpicVin Pro logo branches, so a RegDecode
   logo branch must be added there (and pushed on Sam's go-ahead) before
   the PDF carries RegDecode branding.
5. **Vehicle data** — `/check` shows locked contents only and never invents
   vehicle data for a real registration.
6. **Domain / deploy** — attach `regdecode.site` in Vercel (or chosen host)
   and deploy. Nothing has been pushed or deployed.

## Design notes

Same design system as RegXtract: "Trust & Authority + Conversion" pattern,
Minimalism/Swiss style, trust-blue palette, Poppins + Open Sans, SVG (Lucide)
icons only, visible focus, reduced-motion support, responsive.
No reviews, user counts, awards or guarantees are claimed anywhere on the
site. The site does not state that it uses MOT or obtains data from a third
party.
