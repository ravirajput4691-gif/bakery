import { Wheat, Sparkles, MessageSquareText, Cake, Heart } from "lucide-react";
import { SectionHeading } from "@/components/ui/Feedback";
import { siteConfig } from "@/lib/site-config";

const points = [
  {
    icon: Wheat,
    title: "Freshly Prepared",
    description: "Products are freshly prepared to order for every customer.",
  },
  {
    icon: Sparkles,
    title: "Carefully Selected Ingredients",
    description: "We choose our ingredients thoughtfully for every bake.",
  },
  {
    icon: Cake,
    title: "Customisation Options",
    description: "Flavours, sizes, and designs can be tailored to your occasion.",
  },
  {
    icon: MessageSquareText,
    title: "Easy Order Enquiries",
    description: "Simple enquiry forms make it easy to reach out and place a request.",
  },
  {
    icon: Heart,
    title: "For Every Occasion",
    description: "From everyday treats to celebration centrepieces.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="py-16 md:py-24 bg-beige/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={`Why ${siteConfig.name}`}
          title={`Why Choose ${siteConfig.name}`}
          description="A few reasons customers come back to us for their baking needs."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 md:gap-6">
          {points.map((point) => (
            <div
              key={point.title}
              className="flex flex-col items-center text-center rounded-3xl bg-warm-white border border-beige-dark/60 p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <span className="flex items-center justify-center w-12 h-12 rounded-full bg-pink-100 text-pink-700 mb-4">
                <point.icon className="w-6 h-6" aria-hidden="true" />
              </span>
              <h3 className="font-semibold text-choc-900 mb-1.5">{point.title}</h3>
              <p className="text-sm text-choc-600">{point.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
