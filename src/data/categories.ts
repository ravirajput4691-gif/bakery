import { ProductCategory } from "@/types";

/**
 * EDITABLE SAMPLE DATA
 * Replace names, descriptions, and images with real category content.
 */
export const categories: ProductCategory[] = [
  {
    slug: "cakes",
    name: "Cakes",
    description: "Layered and celebration cakes for every occasion.",
    image:
      "https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=800&q=80&auto=format&fit=crop",
  },
  {
    slug: "cupcakes",
    name: "Cupcakes",
    description: "Individually frosted cupcakes in a range of flavours.",
    image:
      "https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7?w=800&q=80&auto=format&fit=crop",
  },
  {
    slug: "pastries",
    name: "Pastries",
    description: "Flaky, buttery pastries baked fresh.",
    image:
      "https://images.unsplash.com/photo-1509365465985-25d11c17e812?w=800&q=80&auto=format&fit=crop",
  },
  {
    slug: "cookies",
    name: "Cookies",
    description: "Classic and specialty cookies, boxed or loose.",
    image:
      "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=800&q=80&auto=format&fit=crop",
  },
  {
    slug: "bread",
    name: "Bread",
    description: "Everyday and artisan breads baked in-house.",
    image:
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=800&q=80&auto=format&fit=crop",
  },
  {
    slug: "custom-cakes",
    name: "Custom Cakes",
    description: "Personalised cakes designed for your occasion.",
    image:
      "https://images.unsplash.com/photo-1535141192574-5d4897c12636?w=800&q=80&auto=format&fit=crop",
  },
];

export function getCategoryBySlug(slug: string) {
  return categories.find((c) => c.slug === slug);
}
