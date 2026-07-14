import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui/Feedback";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description: `Terms and Conditions for ${siteConfig.name}.`,
  alternates: { canonical: "/terms-and-conditions" },
};

export default function TermsPage() {
  const lastUpdated = new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12 md:py-16">
      <SectionHeading align="left" title="Terms and Conditions" className="mb-4" />
      <p className="text-sm text-choc-500 mb-8">Last updated: {lastUpdated}</p>

      <div className="rounded-2xl bg-beige/50 border border-beige-dark/60 p-4 mb-8 text-sm text-choc-700">
        This is general, editable placeholder content. Please review and adapt it — ideally
        with a legal professional — before publishing.
      </div>

      <div className="space-y-8 text-choc-700 leading-relaxed">
        <section>
          <h2 className="font-display text-2xl text-choc-900 mb-3">1. Acceptance of Terms</h2>
          <p>
            By using this website, you agree to these Terms and Conditions. If you do not
            agree, please do not use this website.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl text-choc-900 mb-3">2. Products &amp; Pricing</h2>
          <p>
            Product listings, descriptions, and prices shown on this website are sample
            content for demonstration purposes and are subject to change. Prices displayed
            do not constitute a final order confirmation — all orders submitted through
            the Order Enquiry or Custom Cake Order forms are subject to confirmation by{" "}
            {siteConfig.name}.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl text-choc-900 mb-3">3. Order Enquiries</h2>
          <p>
            Submitting an order enquiry, contact message, or custom cake request through
            this website does not guarantee availability, pricing, or fulfilment. All
            requests are reviewed and confirmed directly by {siteConfig.name} via phone,
            email, or WhatsApp.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl text-choc-900 mb-3">4. Cart</h2>
          <p>
            The shopping cart on this website is a tool to help you organise items before
            submitting an order enquiry. Adding items to the cart does not place an order
            or reserve stock.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl text-choc-900 mb-3">5. Website Use</h2>
          <p>
            You agree to use this website only for lawful purposes and not to submit false,
            misleading, or malicious information through any form on this site.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl text-choc-900 mb-3">6. Intellectual Property</h2>
          <p>
            Content on this website, including text, layout, and design, belongs to{" "}
            {siteConfig.name} unless otherwise noted. Product images used on this website
            are placeholder images for demonstration and should be replaced with licensed
            or original photography before commercial use.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl text-choc-900 mb-3">7. Limitation of Liability</h2>
          <p>
            {siteConfig.name} is not liable for any indirect or incidental damages arising
            from the use of this website, to the extent permitted by applicable law.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl text-choc-900 mb-3">8. Changes to These Terms</h2>
          <p>
            These Terms and Conditions may be updated from time to time. Continued use of
            the website after changes are posted constitutes acceptance of the updated
            terms.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl text-choc-900 mb-3">9. Contact Us</h2>
          <p>
            For questions about these Terms, please contact us at{" "}
            <a href={siteConfig.contact.emailHref} className="text-choc-900 font-medium underline">
              {siteConfig.contact.email}
            </a>{" "}
            or call {siteConfig.contact.phone}.
          </p>
        </section>
      </div>
    </div>
  );
}
