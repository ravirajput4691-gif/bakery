/**
 * ============================================================
 *  SITE CONFIGURATION — EDIT THIS FILE TO REBRAND THE SITE
 * ============================================================
 * All business-identifying details live here in one place.
 * Only real, provided details are included. Do NOT add an
 * address, founder info, certifications, or stats unless they
 * are actually supplied by the business owner.
 */

export const siteConfig = {
  name: "Cupins",
  tagline: "Freshly Baked Happiness for Every Occasion",
  description:
    "Cupins is a bakery brand crafting cakes, cupcakes, pastries, cookies, bread, and customised cakes for celebrations and everyday treats.",

  // Contact details (provided by the business — keep formatting exact)
  contact: {
    phone: "17841348912", // Displayed and used exactly as provided
    phoneHref: "tel:+17841348912",
    whatsappHref: "https://wa.me/17841348912",
    email: "rfiuhfgysu@mail.in",
    emailHref: "mailto:rfiuhfgysu@mail.in",
  },

  // No physical address has been provided. Keep null until supplied.
  address: null as string | null,

  // No social links have been provided yet. Add here once available, e.g.:
  // socials: { instagram: "https://instagram.com/...", facebook: "..." }
  socials: {} as Record<string, string>,

  // Used for canonical URLs / metadata / sitemap / structured data.
  // Replace with the real production domain before deploying.
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://example-cupins.vercel.app",

  currency: {
    code: "INR",
    symbol: "₹",
  },
} as const;

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "Custom Cakes", href: "/custom-cake" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const footerLinks = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms and Conditions", href: "/terms-and-conditions" },
] as const;
