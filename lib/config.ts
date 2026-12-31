/**
 * RegDecode site configuration.
 *
 * Same UI/design as RegXtract (per Sam, 31 Dec 2026), rebranded for
 * regdecode.site. Price kept at £55 like RegXtract until Sam says otherwise.
 *
 * Checkout is NOT connected yet: Sam has not given a RegDecode payment link,
 * and RegXtract's checkout must not be reused here. Set
 * NEXT_PUBLIC_CHECKOUT_URL in Vercel (or paste the link here) once he
 * provides one. Until then Buy Now shows "checkout not available" and
 * submits nothing.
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
  checkoutUrl: (process.env.NEXT_PUBLIC_CHECKOUT_URL || null) as string | null,
  reportPrice: "£55",
};

export const plans = [
  {
    id: "full",
    name: "Full report",
    price: "£55" as string | null,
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
