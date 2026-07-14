import type { Metadata } from "next";
import { Phone, Mail, MessageCircle } from "lucide-react";
import { ContactForm } from "@/components/forms/ContactForm";
import { SectionHeading } from "@/components/ui/Feedback";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Get in touch with ${siteConfig.name}. Call, WhatsApp, email, or send us a message directly.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 md:py-16">
      <SectionHeading
        align="left"
        eyebrow="Get In Touch"
        title="Contact Us"
        description="We'd love to hear from you. Reach out directly or send a message below."
        className="mb-10"
      />

      <div className="grid md:grid-cols-5 gap-10">
        <div className="md:col-span-2 space-y-6">
          <div className="rounded-3xl bg-warm-white border border-beige-dark/70 p-6 shadow-sm">
            <h2 className="font-display text-xl text-choc-900 mb-4">Reach Us Directly</h2>
            <ul className="space-y-4">
              <li>
                <a
                  href={siteConfig.contact.phoneHref}
                  className="flex items-center gap-3 text-choc-800 hover:text-pink-700 transition-colors"
                >
                  <span className="flex items-center justify-center w-10 h-10 rounded-full bg-pink-100 text-pink-700 shrink-0">
                    <Phone className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-xs text-choc-500">Call</span>
                    <span className="font-medium">{siteConfig.contact.phone}</span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.contact.emailHref}
                  className="flex items-center gap-3 text-choc-800 hover:text-pink-700 transition-colors"
                >
                  <span className="flex items-center justify-center w-10 h-10 rounded-full bg-pink-100 text-pink-700 shrink-0">
                    <Mail className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs text-choc-500">Email</span>
                    <span className="font-medium break-all">{siteConfig.contact.email}</span>
                  </span>
                </a>
              </li>
            </ul>

            <div className="mt-6 grid grid-cols-1 gap-3">
              <Button href={siteConfig.contact.phoneHref}>
                <Phone className="w-4 h-4" aria-hidden="true" />
                Call Now
              </Button>
              <Button href={siteConfig.contact.whatsappHref} variant="whatsapp" external>
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                Message on WhatsApp
              </Button>
              <Button href={siteConfig.contact.emailHref} variant="outline">
                <Mail className="w-4 h-4" aria-hidden="true" />
                Send an Email
              </Button>
            </div>
          </div>
        </div>

        <div className="md:col-span-3">
          <div className="rounded-3xl bg-warm-white border border-beige-dark/70 p-6 sm:p-8 shadow-sm">
            <h2 className="font-display text-xl text-choc-900 mb-5">Send a Message</h2>
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
