import type { Metadata } from "next";
import { Cookie } from "lucide-react";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 py-20 md:py-32 text-center">
      <span className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-pink-100 text-pink-700 mb-6">
        <Cookie className="w-10 h-10" aria-hidden="true" />
      </span>
      <h1 className="font-display text-4xl md:text-5xl text-choc-900 mb-4">
        This Page Has Crumbled Away
      </h1>
      <p className="text-choc-600 text-base md:text-lg max-w-md mx-auto mb-10">
        We couldn&apos;t find the page you were looking for. It may have been moved, or
        the link might be incorrect.
      </p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Button href="/" size="lg">
          Back to Home
        </Button>
        <Button href="/products" variant="outline" size="lg">
          Browse Products
        </Button>
      </div>
    </div>
  );
}
