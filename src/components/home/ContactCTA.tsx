import { Phone, Mail, MessageCircle } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { Button } from "@/components/ui/Button";
import { ScrollReveal } from "@/components/motion/ScrollReveal";

export function ContactCTA() {
  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="scale">
          <div className="relative rounded-3xl bg-choc-900 px-6 py-14 md:px-16 md:py-16 text-center shadow-xl overflow-hidden">
            <div
              className="absolute -top-24 -right-24 w-80 h-80 rounded-full opacity-30 pointer-events-none blob blob-b"
              style={{ background: "radial-gradient(circle, var(--color-pink-500), transparent 70%)" }}
            />
            <div
              className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full opacity-20 pointer-events-none blob blob-a"
              style={{ background: "radial-gradient(circle, var(--color-choc-500), transparent 70%)" }}
            />

            <div className="relative">
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-warm-white text-balance">
                Have a Question or Ready to Order?
              </h2>
              <p className="mt-4 text-cream/75 max-w-lg mx-auto text-balance">
                Reach out to {siteConfig.name} directly — we&apos;re happy to help with your order.
              </p>

              <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-2 text-cream/90 text-sm">
                <span className="flex items-center gap-2">
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  {siteConfig.contact.phone}
                </span>
                <span className="hidden sm:inline text-cream/40">•</span>
                <span className="flex items-center gap-2 break-all">
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  {siteConfig.contact.email}
                </span>
              </div>

              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
                <Button href={siteConfig.contact.phoneHref} variant="primary" className="!bg-warm-white !text-choc-900 hover:!bg-cream">
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  Call Now
                </Button>
                <Button href={siteConfig.contact.emailHref} variant="outline" className="!border-warm-white !text-warm-white hover:!bg-warm-white hover:!text-choc-900">
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  Email Us
                </Button>
                <Button href={siteConfig.contact.whatsappHref} variant="whatsapp" external>
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  WhatsApp
                </Button>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
