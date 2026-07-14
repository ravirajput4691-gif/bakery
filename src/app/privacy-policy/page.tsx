import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui/Feedback";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${siteConfig.name}.`,
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  const lastUpdated = new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12 md:py-16">
      <SectionHeading align="left" title="Privacy Policy" className="mb-4" />
      <p className="text-sm text-choc-500 mb-8">Last updated: {lastUpdated}</p>

      <div className="rounded-2xl bg-beige/50 border border-beige-dark/60 p-4 mb-8 text-sm text-choc-700">
        This is general, editable placeholder content. Please review and adapt it — ideally
        with a legal professional — to accurately reflect {siteConfig.name}&apos;s actual data
        practices before publishing.
      </div>

      <div className="space-y-8 text-choc-700 leading-relaxed">
        <section>
          <h2 className="font-display text-2xl text-choc-900 mb-3">1. Introduction</h2>
          <p>
            This Privacy Policy explains how {siteConfig.name} (&quot;we&quot;, &quot;us&quot;, or
            &quot;our&quot;) collects, uses, and protects information submitted through this
            website, including via our contact form, order enquiry form, and custom cake
            order form.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl text-choc-900 mb-3">2. Information We Collect</h2>
          <p>When you use this website, we may collect the following information that you provide directly:</p>
          <ul className="list-disc pl-6 mt-3 space-y-1.5">
            <li>Name</li>
            <li>Mobile number</li>
            <li>Email address</li>
            <li>Order, product, and custom cake preference details</li>
            <li>Messages or enquiries you submit through our forms</li>
          </ul>
          <p className="mt-3">
            We do not knowingly collect sensitive personal information, and we do not
            require payment or financial details through this website.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl text-choc-900 mb-3">3. How We Use Your Information</h2>
          <ul className="list-disc pl-6 space-y-1.5">
            <li>To respond to contact messages, order enquiries, and custom cake requests</li>
            <li>To communicate with you about your enquiry via phone, email, or WhatsApp</li>
            <li>To improve our products and website experience</li>
          </ul>
        </section>

        <section>
          <h2 className="font-display text-2xl text-choc-900 mb-3">4. Cart &amp; Local Storage</h2>
          <p>
            Items you add to your shopping cart are stored locally in your browser (using
            local storage) so your cart is preserved between visits. This cart data stays
            on your device and is only sent to us if you submit it as part of an order
            enquiry.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl text-choc-900 mb-3">5. Data Sharing</h2>
          <p>
            We do not sell your personal information. Submitted form data is used solely
            to respond to your enquiry and is not shared with third parties except as
            required to operate this website (for example, hosting infrastructure) or as
            required by law.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl text-choc-900 mb-3">6. Data Retention</h2>
          <p>
            We retain submitted enquiry information only as long as needed to respond to
            and fulfil your request, unless a longer retention period is required for
            legitimate business or legal purposes.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl text-choc-900 mb-3">7. Your Choices</h2>
          <p>
            You may clear your cart at any time from the cart page. You may also contact
            us using the details below to ask questions about information you&apos;ve
            submitted.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl text-choc-900 mb-3">8. Contact Us</h2>
          <p>
            If you have questions about this Privacy Policy, please contact us at{" "}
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
