import { siteConfig } from "./site-config";

export function cn(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(" ");
}

export function formatPrice(amount: number): string {
  return `${siteConfig.currency.symbol}${amount.toLocaleString("en-IN")}`;
}

export function buildWhatsAppLink(message?: string): string {
  const base = siteConfig.contact.whatsappHref;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

/** Slug-safe id generator for cart line items (product + variant + notes). */
export function buildCartLineId(
  productId: string,
  variantId?: string,
  instructions?: string
): string {
  const notesPart = instructions ? `-${hashString(instructions)}` : "";
  return `${productId}${variantId ? `-${variantId}` : ""}${notesPart}`;
}

function hashString(input: string): string {
  let hash = 0;
  for (let i = 0; i < input.length; i++) {
    hash = (hash << 5) - hash + input.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash).toString(36);
}

export function getTodayDateString(): string {
  return new Date().toISOString().split("T")[0];
}
