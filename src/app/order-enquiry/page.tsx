import type { Metadata } from "next";
import { Suspense } from "react";
import { OrderEnquiryForm } from "@/components/forms/OrderEnquiryForm";
import { SectionHeading } from "@/components/ui/Feedback";
import { LoadingSpinner } from "@/components/ui/Feedback";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Order Enquiry",
  description: `Submit an order enquiry to ${siteConfig.name} with your product details, preferred date, and cart summary.`,
  alternates: { canonical: "/order-enquiry" },
  robots: { index: false, follow: true },
};

export default function OrderEnquiryPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 md:py-16">
      <SectionHeading
        align="left"
        eyebrow="Let's Get Baking"
        title="Order Enquiry"
        description="Share your order details below and we'll follow up to confirm availability and pricing."
        className="mb-10"
      />
      <Suspense fallback={<LoadingSpinner label="Loading form…" className="py-16" />}>
        <OrderEnquiryForm />
      </Suspense>
    </div>
  );
}
