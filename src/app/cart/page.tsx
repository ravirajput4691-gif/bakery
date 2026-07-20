import type { Metadata } from "next";
import { CartPageClient } from "@/components/cart/CartPageClient";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Your Cart",
  description: `Review the items in your ${siteConfig.name} cart before submitting an order enquiry.`,
  alternates: { canonical: "/cart" },
  robots: { index: false, follow: true },
};

export default function CartPage() {
  return <CartPageClient />;
}
