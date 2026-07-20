import type { Metadata } from "next";
import { CustomCakeForm } from "@/components/forms/CustomCakeForm";
import { SectionHeading } from "@/components/ui/Feedback";
import { siteConfig } from "@/lib/site-config";
import { Phone, Mail } from "lucide-react";

export const metadata: Metadata = {
  title: "Custom Cake Order",
  description:
    `Design your own custom cake with ${siteConfig.name} — choose your occasion, size, flavour, and design preference.`,
  alternates: { canonical: "/custom-cake" },
};

export default function CustomCakePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12 md:py-16">
      <SectionHeading
        align="left"
        eyebrow="Made For You"
        title="Custom Cake Order"
        description="Tell us about your occasion and preferences below, and we'll follow up to confirm every detail."
        className="mb-10"
      />

      <div className="rounded-3xl bg-warm-white border border-beige-dark/70 p-6 sm:p-8 md:p-10 shadow-sm">
        <CustomCakeForm />
      </div>

      <p className="mt-6 text-center text-sm text-choc-600">
        Prefer to talk it through? Call{" "}
        <a href={siteConfig.contact.phoneHref} className="inline-flex items-center gap-1 font-medium text-choc-800 hover:text-pink-700">
          <Phone className="w-3.5 h-3.5" aria-hidden="true" />
          {siteConfig.contact.phone}
        </a>{" "}
        or email{" "}
        <a href={siteConfig.contact.emailHref} className="inline-flex items-center gap-1 font-medium text-choc-800 hover:text-pink-700 break-all">
          <Mail className="w-3.5 h-3.5" aria-hidden="true" />
          {siteConfig.contact.email}
        </a>
        .
      </p>
    </div>
  );
}
