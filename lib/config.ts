/**
 * RegDecode site configuration.
 *
 * Same UI/design as RegXtract (per Sam, 31 Dec 2026), rebranded for
 * regdecode.site. Price £58 (Sam, 1 Jan 2027), matching the Freemius checkout total.
 *
 * Checkout: Freemius product 40149 / plan 91541, restored 1 Jan 2027
 * on Sam's word after a brief Payoneer spell. Buy Now first emails
 * the entry form via /api/order (like RegXtract), then redirects to
 * this checkout. Override with NEXT_PUBLIC_CHECKOUT_URL in Vercel
 * if the link changes.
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
    "https://checkout.freemius.com/product/40149/plan/91541/") as string | null,
  reportPrice: "£58",
};

export const plans = [
  {
    id: "full",
    name: "Full report",
    price: "£58" as string | null,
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
