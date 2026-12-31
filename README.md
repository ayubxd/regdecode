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

1. **Checkout** — not connected yet. Sam has not given a RegDecode payment
   link, and RegXtract's checkout is deliberately not reused. Set
   `NEXT_PUBLIC_CHECKOUT_URL` in Vercel (or paste the link in
   `lib/config.ts`) once provided. Until then Buy Now shows "checkout not
   available" and submits nothing. Price is £55 like RegXtract until Sam
   says otherwise.
2. **Contact email** — defaults to `support@regdecode.site` (mailbox not
   verified); override with `NEXT_PUBLIC_CONTACT_EMAIL`.
3. **Order-entry email** — `/api/order` emails REG + modal form to
   `NOTIFY_EMAIL_TO` via Gmail SMTP. Set `GMAIL_USER`, `GMAIL_APP_PASSWORD`,
   `NOTIFY_EMAIL_TO` in Vercel environment variables (see `.env.example`).
   Never commit secret values.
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
