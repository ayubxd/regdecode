/**
 * RegDecode site configuration.
 *
 * Same UI/design as RegXtract (per Sam, 31 Dec 2026), rebranded for
 * regdecode.site. Price £59 (Sam, 1 Jan 2027); Payoneer checkout total £59.99.
 *
 * Checkout: Payoneer payment-request link (given by Sam 1 Jan 2027,
 * payee "Epicvin pro", £59.99 GBP, due 6 Jan 2027, no single-use
 * statement; same link as EpicVin Pro). Freemius removed for now —
 * previous Freemius checkout was product 40149 / plan 91541
 * (https://checkout.freemius.com/product/40149/plan/91541/), restore
 * it when Sam says so. Buy Now first emails the entry form via
 * /api/order (like RegXtract), then redirects to this checkout.
 * Payoneer has no auto-redirect to /thank-you. Override with
 * NEXT_PUBLIC_CHECKOUT_URL in Vercel if the link changes.
 *
 * Contact email defaults to support@regdecode.site (mailbox not verified);
 * override with NEXT_PUBLIC_CONTACT_EMAIL.
 *
 * Order-entry emails are sent by /api/order via Gmail SMTP using env vars
 * GMAIL_USER, GMAIL_APP_PASSWORD, NOTIFY_EMAIL_TO (set them in Vercel —
 * never commit secret values to this repo).
 * /check shows a locked preview of the report contents.
 */
export const site = {
  name: "RegDecode",
  domain: "regdecode.site",
  url: "https://regdecode.site",
  tagline: "UK vehicle history checks by registration number",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "support@regdecode.site",
  checkoutUrl: (process.env.NEXT_PUBLIC_CHECKOUT_URL ||
    "https://link.payoneer.com/Token?t=5CB58D6EF31D487CBB645A7885EAF04D") as string | null,
  reportPrice: "£59",
};

export const plans = [
  {
    id: "full",
    name: "Full report",
    price: "£59" as string | null,
    unit: "one vehicle",
    blurb: "The complete vehicle details report for your own car — engine, gearbox, make, model and full technical specifications.",
    features: [
      "Engine type — hybrid or electric",
      "Gearbox & transmission",
      "Make & model details",
      "Vehicle weight & number of doors",
      "Fuel type",
      "Available technical specifications",
      "Downloadable report",
    ],
    cta: "Get the full report",
    featured: true,
  },
];
