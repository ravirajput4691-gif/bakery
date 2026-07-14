import { Product } from "@/types";

/**
 * ============================================================
 *  EDITABLE SAMPLE PRODUCT DATA — FOR DEMONSTRATION PURPOSES
 * ============================================================
 * All names, descriptions, prices, and images below are sample
 * placeholder content. Replace with real Cupins products,
 * pricing, and photography before going live.
 *
 * Images are sourced from Unsplash (free-to-use placeholder
 * photography) and should be swapped for real product photos.
 */
export const products: Product[] = [
  {
    id: "p-001",
    slug: "chocolate-truffle-cake",
    name: "Chocolate Truffle Cake",
    category: "cakes",
    price: 599,
    shortDescription: "Rich chocolate sponge layered with truffle ganache.",
    description:
      "A classic chocolate truffle cake made with soft chocolate sponge layers and a smooth truffle ganache finish. A popular choice for birthdays and celebrations. (Sample product — edit description and price.)",
    images: [
      {
        src: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=1000&q=80&auto=format&fit=crop",
        alt: "Chocolate truffle cake with ganache finish",
      },
      {
        src: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=1000&q=80&auto=format&fit=crop",
        alt: "Slice of chocolate truffle cake on a plate",
      },
    ],
    variants: [
      { id: "v-half", label: "0.5 kg", priceModifier: 0 },
      { id: "v-one", label: "1 kg", priceModifier: 450 },
      { id: "v-two", label: "2 kg", priceModifier: 1100 },
    ],
    isFeatured: true,
    tags: ["chocolate", "birthday", "bestseller-sample"],
  },
  {
    id: "p-002",
    slug: "red-velvet-cake",
    name: "Red Velvet Cake",
    category: "cakes",
    price: 649,
    shortDescription: "Soft red velvet sponge with cream cheese frosting.",
    description:
      "A delicate red velvet sponge finished with smooth cream cheese frosting. Suitable for anniversaries, birthdays, and everyday celebrations. (Sample product — edit description and price.)",
    images: [
      {
        src: "https://images.unsplash.com/photo-1586985289906-406988974504?w=1000&q=80&auto=format&fit=crop",
        alt: "Red velvet cake with cream cheese frosting",
      },
    ],
    variants: [
      { id: "v-half", label: "0.5 kg", priceModifier: 0 },
      { id: "v-one", label: "1 kg", priceModifier: 480 },
    ],
    isFeatured: true,
    tags: ["red velvet", "anniversary"],
  },
  {
    id: "p-003",
    slug: "vanilla-cupcake-box",
    name: "Vanilla Cupcake Box (Set of 6)",
    category: "cupcakes",
    price: 349,
    shortDescription: "Six vanilla cupcakes topped with buttercream swirls.",
    description:
      "A box of six freshly baked vanilla cupcakes, each finished with a buttercream swirl. Great for small gatherings or gifting. (Sample product — edit description and price.)",
    images: [
      {
        src: "https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7?w=1000&q=80&auto=format&fit=crop",
        alt: "Box of six vanilla cupcakes with buttercream swirls",
      },
    ],
    isFeatured: true,
    tags: ["cupcake", "gifting"],
  },
  {
    id: "p-004",
    slug: "chocolate-chip-cupcake-box",
    name: "Chocolate Chip Cupcake Box (Set of 6)",
    category: "cupcakes",
    price: 379,
    shortDescription: "Six chocolate cupcakes with chocolate-chip topping.",
    description:
      "Soft chocolate cupcakes studded with chocolate chips and topped with a light frosting swirl. (Sample product — edit description and price.)",
    images: [
      {
        src: "https://images.unsplash.com/photo-1587668178277-295251f900ce?w=1000&q=80&auto=format&fit=crop",
        alt: "Chocolate chip cupcakes on a serving tray",
      },
    ],
    tags: ["cupcake", "chocolate"],
  },
  {
    id: "p-005",
    slug: "butter-croissant",
    name: "Butter Croissant",
    category: "pastries",
    price: 89,
    shortDescription: "Flaky, buttery, layered croissant baked fresh.",
    description:
      "A classic French-style butter croissant with a crisp exterior and soft, layered interior. (Sample product — edit description and price.)",
    images: [
      {
        src: "https://images.unsplash.com/photo-1509365465985-25d11c17e812?w=1000&q=80&auto=format&fit=crop",
        alt: "Freshly baked butter croissant",
      },
    ],
    isFeatured: true,
    tags: ["pastry", "breakfast"],
  },
  {
    id: "p-006",
    slug: "danish-pastry-assorted",
    name: "Assorted Danish Pastries (Box of 4)",
    category: "pastries",
    price: 299,
    shortDescription: "A mix of four fruit and cream danish pastries.",
    description:
      "An assorted box of four danish pastries with seasonal fruit and cream fillings. (Sample product — edit description and price.)",
    images: [
      {
        src: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=1000&q=80&auto=format&fit=crop",
        alt: "Assorted danish pastries in a box",
      },
    ],
    tags: ["pastry", "assorted"],
  },
  {
    id: "p-007",
    slug: "chocolate-chip-cookies",
    name: "Chocolate Chip Cookies (Pack of 6)",
    category: "cookies",
    price: 179,
    shortDescription: "Classic chewy chocolate chip cookies.",
    description:
      "A pack of six chewy, golden-baked chocolate chip cookies made with real chocolate chunks. (Sample product — edit description and price.)",
    images: [
      {
        src: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=1000&q=80&auto=format&fit=crop",
        alt: "Stack of chocolate chip cookies",
      },
    ],
    isFeatured: true,
    tags: ["cookie", "chocolate"],
  },
  {
    id: "p-008",
    slug: "oatmeal-raisin-cookies",
    name: "Oatmeal Raisin Cookies (Pack of 6)",
    category: "cookies",
    price: 169,
    shortDescription: "Wholesome oatmeal cookies with raisins.",
    description:
      "Soft-baked oatmeal cookies with raisins, offering a comforting everyday treat. (Sample product — edit description and price.)",
    images: [
      {
        src: "https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?w=1000&q=80&auto=format&fit=crop",
        alt: "Oatmeal raisin cookies on parchment paper",
      },
    ],
    tags: ["cookie", "oatmeal"],
  },
  {
    id: "p-009",
    slug: "sourdough-loaf",
    name: "Classic Sourdough Loaf",
    category: "bread",
    price: 229,
    shortDescription: "Naturally leavened sourdough with a crisp crust.",
    description:
      "A naturally leavened sourdough loaf with a crisp crust and an open, airy crumb. (Sample product — edit description and price.)",
    images: [
      {
        src: "https://images.unsplash.com/photo-1585478259715-4d3a5f7fa628?w=1000&q=80&auto=format&fit=crop",
        alt: "Sourdough bread loaf with crisp crust",
      },
    ],
    isFeatured: true,
    tags: ["bread", "sourdough"],
  },
  {
    id: "p-010",
    slug: "whole-wheat-bread",
    name: "Whole Wheat Sandwich Bread",
    category: "bread",
    price: 129,
    shortDescription: "Soft whole wheat loaf, ideal for sandwiches.",
    description:
      "A soft, everyday whole wheat loaf baked for sandwiches and toast. (Sample product — edit description and price.)",
    images: [
      {
        src: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=1000&q=80&auto=format&fit=crop",
        alt: "Sliced whole wheat sandwich bread",
      },
    ],
    tags: ["bread", "everyday"],
  },
  {
    id: "p-011",
    slug: "custom-birthday-cake",
    name: "Custom Birthday Cake",
    category: "custom-cakes",
    price: 899,
    shortDescription: "A personalised cake designed for birthdays.",
    description:
      "A fully customisable birthday cake — choose your size, flavour, design preference, and message. Use the Custom Cake Order page for full personalisation options. (Sample product — edit description and starting price.)",
    images: [
      {
        src: "https://images.unsplash.com/photo-1535141192574-5d4897c12636?w=1000&q=80&auto=format&fit=crop",
        alt: "Custom decorated birthday cake",
      },
    ],
    variants: [
      { id: "v-one", label: "1 kg", priceModifier: 0 },
      { id: "v-two", label: "2 kg", priceModifier: 750 },
      { id: "v-three", label: "3 kg", priceModifier: 1500 },
    ],
    isFeatured: true,
    isCustomisable: true,
    tags: ["custom", "birthday"],
  },
  {
    id: "p-012",
    slug: "custom-anniversary-cake",
    name: "Custom Anniversary Cake",
    category: "custom-cakes",
    price: 949,
    shortDescription: "A personalised cake designed for anniversaries.",
    description:
      "A customisable anniversary cake — choose your size, flavour, and design preference. Use the Custom Cake Order page for full personalisation options. (Sample product — edit description and starting price.)",
    images: [
      {
        src: "https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=1000&q=80&auto=format&fit=crop",
        alt: "Custom decorated anniversary cake",
      },
    ],
    variants: [
      { id: "v-one", label: "1 kg", priceModifier: 0 },
      { id: "v-two", label: "2 kg", priceModifier: 750 },
    ],
    isCustomisable: true,
    tags: ["custom", "anniversary"],
  },
];

export function getProductBySlug(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function getRelatedProducts(product: Product, limit = 4) {
  return products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, limit);
}

export function getFeaturedProducts() {
  return products.filter((p) => p.isFeatured);
}
