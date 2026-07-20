import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui/Feedback";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/lib/site-config";
import { Cake, Heart, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${siteConfig.name}, a bakery brand focused on creating enjoyable baked products and customised cakes for celebrations.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12 md:py-16">
      <SectionHeading
        align="left"
        eyebrow="Our Story"
        title={`About ${siteConfig.name}`}
        className="mb-8"
      />

      <div className="prose-none space-y-5 text-choc-700 leading-relaxed text-base md:text-lg">
        <p>
          {siteConfig.name} is a bakery brand focused on creating enjoyable baked products
          and customised cakes for celebrations. From everyday treats like cookies and
          brownies to centrepiece cakes for special occasions, our goal is to make baking
          that fits naturally into people&apos;s lives and celebrations.
        </p>
        <p>
          We work across a range of categories — cakes, bento cakes, cheesecakes, mousse,
          brownies, cookies, and tarts — so that whether you&apos;re after something
          simple for the everyday or something personalised for a milestone moment,
          there&apos;s something made with care.
        </p>
        <p>
          Customisation is at the heart of what we do. Our Custom Cake Order option lets
          you choose the occasion, size, flavour, and design preference so the final
          product reflects what you actually have in mind.
        </p>
        <p>
          If you have questions about a product, an order, or a custom request, our
          Contact page and Order Enquiry form make it easy to reach out and start a
          conversation.
        </p>
      </div>

      <div className="mt-12 grid sm:grid-cols-3 gap-5">
        <div className="rounded-3xl bg-beige/50 border border-beige-dark/60 p-6 text-center">
          <Cake className="w-8 h-8 text-pink-700 mx-auto mb-3" aria-hidden="true" />
          <h3 className="font-semibold text-choc-900 mb-1">Everyday & Celebration Bakes</h3>
          <p className="text-sm text-choc-600">A range spanning daily treats to special-occasion cakes.</p>
        </div>
        <div className="rounded-3xl bg-beige/50 border border-beige-dark/60 p-6 text-center">
          <Sparkles className="w-8 h-8 text-pink-700 mx-auto mb-3" aria-hidden="true" />
          <h3 className="font-semibold text-choc-900 mb-1">Customisation First</h3>
          <p className="text-sm text-choc-600">Occasion, size, flavour, and design — tailored to you.</p>
        </div>
        <div className="rounded-3xl bg-beige/50 border border-beige-dark/60 p-6 text-center">
          <Heart className="w-8 h-8 text-pink-700 mx-auto mb-3" aria-hidden="true" />
          <h3 className="font-semibold text-choc-900 mb-1">Easy to Reach</h3>
          <p className="text-sm text-choc-600">Simple enquiry forms for orders, custom cakes, and questions.</p>
        </div>
      </div>

      <div className="mt-12 text-center">
        <Button href="/contact" size="lg">
          Get in Touch
        </Button>
      </div>
    </div>
  );
}
