/**
 * ============================================================
 *  SITE CONFIGURATION — EDIT THIS FILE TO REBRAND THE SITE
 * ============================================================
 * All business-identifying details live here in one place.
 */

export const siteConfig = {
  name: "Joylicious",
  tagline: "Joy in Every Bite",
  description:
    "Joylicious is a bakery brand crafting cakes, bento cakes, cheesecakes, mousse, brownies, cookies, and tarts for celebrations and everyday treats.",

  // Contact details (provided by the business — keep formatting exact)
  contact: {
    phone: "9554875020", // Displayed exactly as provided
    phoneHref: "tel:+919554875020",
    whatsappHref: "https://wa.me/919554875020",
    email: "ravirajput4691@gmail.com",
    emailHref: "mailto:ravirajput4691@gmail.com",
  },

  // No physical address has been provided. Keep null until supplied.
  address: null as string | null,

  // No social links have been provided yet. Add here once available, e.g.:
  // socials: { instagram: "https://instagram.com/...", facebook: "..." }
  socials: {} as Record<string, string>,

  // Used for canonical URLs / metadata / sitemap / structured data.
  // Replace with the real production domain before deploying.
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://joylicious.vercel.app",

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
