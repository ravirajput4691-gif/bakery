import { ProductCategory } from "@/types";

/**
 * Category list reflecting Joylicious's actual menu lineup.
 * Images: local files under /public/images/products are real
 * Joylicious product photos; images.unsplash.com URLs are used
 * only where a clean product-specific photo wasn't available.
 */
export const categories: ProductCategory[] = [
  {
    slug: "cakes",
    name: "Cakes",
    description: "Layered celebration cakes in 500g and 1kg sizes.",
    image: "/images/products/gold-leaf-chocolate-cake.jpg",
  },
  {
    slug: "bento-cakes",
    name: "Bento Cakes",
    description: "Personal-size cakes, perfect for small celebrations.",
    image: "/images/products/pink-shell-bento-cake.jpg",
  },
  {
    slug: "cheesecakes",
    name: "Cheesecakes",
    description: "Baked cheesecakes in 600g and 1.2kg sizes.",
    image: "/images/products/mixed-cheesecake-wheel.jpg",
  },
  {
    slug: "cheesecake-shots",
    name: "Cheesecake Shots",
    description: "Individual cheesecake cups in Small, Medium, and Large.",
    image: "/images/products/strawberry-cheesecake-shot.jpg",
  },
  {
    slug: "cheesecake-tubs",
    name: "Cheesecake Tubs",
    description: "Shareable cheesecake tubs in Medium and Large.",
    image: "/images/products/pistachio-cheesecake-tub.jpg",
  },
  {
    slug: "mousse",
    name: "Mousse",
    description: "Silky mousse cups in Small and Medium.",
    image: "/images/products/pistachio-mousse-loaf.jpg",
  },
  {
    slug: "brownies",
    name: "Brownie Goodness",
    description: "Brownies, brownie crumble, parfait, and dry loaf cake.",
    image: "https://images.unsplash.com/photo-1688577727939-3c065e99890b?w=800&q=80&auto=format&fit=crop",
  },
  {
    slug: "cookies",
    name: "Cookies",
    description: "Bulk-pack cookies in a range of flavours.",
    image: "https://images.unsplash.com/photo-1571165841024-2ce92069301d?w=800&q=80&auto=format&fit=crop",
  },
  {
    slug: "tarts",
    name: "Tarts",
    description: "Individual tarts in Small and Medium.",
    image: "https://images.unsplash.com/photo-1670819916757-e8d5935a6c65?w=800&q=80&auto=format&fit=crop",
  },
];

export function getCategoryBySlug(slug: string) {
  return categories.find((c) => c.slug === slug);
}
