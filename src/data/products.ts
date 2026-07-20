import { Product } from "@/types";

/**
 * ============================================================
 *  JOYLICIOUS PRODUCT CATALOG
 * ============================================================
 * Prices and flavours transcribed from the Joylicious menu.
 * Images: local files under /public/images/products are real
 * Joylicious product photos; images.unsplash.com URLs are used
 * only for categories (brownies, cookies, tarts) where a clean
 * product-specific photo from the menu was not available —
 * swap these for real photos any time by editing `image` below.
 */
export const products: Product[] = [
  {
    id: "brownie-per-pc",
    slug: "brownie-per-pc",
    name: "Brownie (Per Pc)",
    category: "brownies",
    price: 80,
    shortDescription: "A single fudgy chocolate brownie, baked fresh.",
    description: "A single fudgy chocolate brownie, baked fresh.",
    images: [
      {
        src: "https://images.unsplash.com/photo-1688577727939-3c065e99890b?w=1000&q=80&auto=format&fit=crop",
        alt: "Brownie (Per Pc) from Joylicious",
      },
    ],
  },
  {
    id: "brownie-crumble",
    slug: "brownie-crumble",
    name: "Brownie Crumble",
    category: "brownies",
    price: 280,
    shortDescription: "Layered brownie crumble dessert, rich and chocolatey.",
    description: "Layered brownie crumble dessert, rich and chocolatey.",
    images: [
      {
        src: "https://images.unsplash.com/photo-1688577727939-3c065e99890b?w=1000&q=80&auto=format&fit=crop",
        alt: "Brownie Crumble from Joylicious",
      },
    ],
  },
  {
    id: "brownie-parfait",
    slug: "brownie-parfait",
    name: "Brownie Parfait",
    category: "brownies",
    price: 180,
    shortDescription: "A layered brownie parfait, served chilled.",
    description: "A layered brownie parfait, served chilled.",
    images: [
      {
        src: "https://images.unsplash.com/photo-1688577727939-3c065e99890b?w=1000&q=80&auto=format&fit=crop",
        alt: "Brownie Parfait from Joylicious",
      },
    ],
  },
  {
    id: "dry-loaf-cake",
    slug: "dry-loaf-cake",
    name: "Dry Loaf Cake",
    category: "brownies",
    price: 100,
    shortDescription: "A simple dry loaf cake, light and everyday.",
    description: "A simple dry loaf cake, light and everyday.",
    images: [
      {
        src: "https://images.unsplash.com/photo-1688577727939-3c065e99890b?w=1000&q=80&auto=format&fit=crop",
        alt: "Dry Loaf Cake from Joylicious",
      },
    ],
  },
  {
    id: "mousse-chocoluxe",
    slug: "mousse-chocoluxe",
    name: "Chocoluxe Mousse",
    category: "mousse",
    price: 70,
    shortDescription: "A smooth chocoluxe mousse cup, chilled and freshly made.",
    description: "A smooth chocoluxe mousse cup, layered and freshly made. Available in Small and Medium.",
    images: [
      {
        src: "/images/products/chocolate-rose-mousse-cups.jpg",
        alt: "Chocoluxe mousse cup from Joylicious",
      },
    ],
    variants: [
      { id: "v-small", label: "Small", priceModifier: 0 },
      { id: "v-medium", label: "Medium", priceModifier: 50 },
    ],
    isFeatured: true,
  },
  {
    id: "mousse-strawberry-chocolate",
    slug: "mousse-strawberry-chocolate",
    name: "Strawberry Chocolate Mousse",
    category: "mousse",
    price: 80,
    shortDescription: "A smooth strawberry chocolate mousse cup, chilled and freshly made.",
    description: "A smooth strawberry chocolate mousse cup, layered and freshly made. Available in Small and Medium.",
    images: [
      {
        src: "/images/products/pistachio-mousse-loaf.jpg",
        alt: "Strawberry Chocolate mousse cup from Joylicious",
      },
    ],
    variants: [
      { id: "v-small", label: "Small", priceModifier: 0 },
      { id: "v-medium", label: "Medium", priceModifier: 50 },
    ],
  },
  {
    id: "cc-shot-biscoff",
    slug: "cc-shot-biscoff",
    name: "Biscoff Cheesecake Shot",
    category: "cheesecake-shots",
    price: 80,
    shortDescription: "A creamy biscoff cheesecake shot, individually portioned.",
    description: "A creamy biscoff cheesecake shot, individually portioned in a clear cup. Available in Small, Medium, and Large.",
    images: [
      {
        src: "/images/products/strawberry-cheesecake-shot.jpg",
        alt: "Biscoff cheesecake shot from Joylicious",
      },
    ],
    variants: [
      { id: "v-small", label: "Small", priceModifier: 0 },
      { id: "v-medium", label: "Medium", priceModifier: 40 },
      { id: "v-large", label: "Large", priceModifier: 80 },
    ],
  },
  {
    id: "cc-shot-tiramisu",
    slug: "cc-shot-tiramisu",
    name: "Tiramisu Cheesecake Shot",
    category: "cheesecake-shots",
    price: 80,
    shortDescription: "A creamy tiramisu cheesecake shot, individually portioned.",
    description: "A creamy tiramisu cheesecake shot, individually portioned in a clear cup. Available in Small, Medium, and Large.",
    images: [
      {
        src: "/images/products/strawberry-cheesecake-shot.jpg",
        alt: "Tiramisu cheesecake shot from Joylicious",
      },
    ],
    variants: [
      { id: "v-small", label: "Small", priceModifier: 0 },
      { id: "v-medium", label: "Medium", priceModifier: 40 },
      { id: "v-large", label: "Large", priceModifier: 80 },
    ],
  },
  {
    id: "cc-shot-strawberry",
    slug: "cc-shot-strawberry",
    name: "Strawberry Cheesecake Shot",
    category: "cheesecake-shots",
    price: 80,
    shortDescription: "A creamy strawberry cheesecake shot, individually portioned.",
    description: "A creamy strawberry cheesecake shot, individually portioned in a clear cup. Available in Small, Medium, and Large.",
    images: [
      {
        src: "/images/products/strawberry-cheesecake-shot.jpg",
        alt: "Strawberry cheesecake shot from Joylicious",
      },
    ],
    variants: [
      { id: "v-small", label: "Small", priceModifier: 0 },
      { id: "v-medium", label: "Medium", priceModifier: 40 },
      { id: "v-large", label: "Large", priceModifier: 60 },
    ],
    isFeatured: true,
  },
  {
    id: "cc-shot-pistachio",
    slug: "cc-shot-pistachio",
    name: "Pistachio Cheesecake Shot",
    category: "cheesecake-shots",
    price: 85,
    shortDescription: "A creamy pistachio cheesecake shot, individually portioned.",
    description: "A creamy pistachio cheesecake shot, individually portioned in a clear cup. Available in Small, Medium, and Large.",
    images: [
      {
        src: "/images/products/strawberry-cheesecake-shot.jpg",
        alt: "Pistachio cheesecake shot from Joylicious",
      },
    ],
    variants: [
      { id: "v-small", label: "Small", priceModifier: 0 },
      { id: "v-medium", label: "Medium", priceModifier: 45 },
      { id: "v-large", label: "Large", priceModifier: 85 },
    ],
  },
  {
    id: "cc-shot-pineapple",
    slug: "cc-shot-pineapple",
    name: "Pineapple Cheesecake Shot",
    category: "cheesecake-shots",
    price: 70,
    shortDescription: "A creamy pineapple cheesecake shot, individually portioned.",
    description: "A creamy pineapple cheesecake shot, individually portioned in a clear cup. Available in Small, Medium, and Large.",
    images: [
      {
        src: "/images/products/strawberry-cheesecake-shot.jpg",
        alt: "Pineapple cheesecake shot from Joylicious",
      },
    ],
    variants: [
      { id: "v-small", label: "Small", priceModifier: 0 },
      { id: "v-medium", label: "Medium", priceModifier: 30 },
      { id: "v-large", label: "Large", priceModifier: 50 },
    ],
  },
  {
    id: "cc-shot-mango",
    slug: "cc-shot-mango",
    name: "Mango Cheesecake Shot",
    category: "cheesecake-shots",
    price: 80,
    shortDescription: "A creamy mango cheesecake shot, individually portioned.",
    description: "A creamy mango cheesecake shot, individually portioned in a clear cup. Available in Small, Medium, and Large.",
    images: [
      {
        src: "/images/products/strawberry-cheesecake-shot.jpg",
        alt: "Mango cheesecake shot from Joylicious",
      },
    ],
    variants: [
      { id: "v-small", label: "Small", priceModifier: 0 },
      { id: "v-medium", label: "Medium", priceModifier: 20 },
      { id: "v-large", label: "Large", priceModifier: 40 },
    ],
  },
  {
    id: "cc-shot-blueberry",
    slug: "cc-shot-blueberry",
    name: "Blueberry Cheesecake Shot",
    category: "cheesecake-shots",
    price: 85,
    shortDescription: "A creamy blueberry cheesecake shot, individually portioned.",
    description: "A creamy blueberry cheesecake shot, individually portioned in a clear cup. Available in Small, Medium, and Large.",
    images: [
      {
        src: "/images/products/strawberry-cheesecake-shot.jpg",
        alt: "Blueberry cheesecake shot from Joylicious",
      },
    ],
    variants: [
      { id: "v-small", label: "Small", priceModifier: 0 },
      { id: "v-medium", label: "Medium", priceModifier: 35 },
      { id: "v-large", label: "Large", priceModifier: 55 },
    ],
  },
  {
    id: "cc-tub-biscoff",
    slug: "cc-tub-biscoff",
    name: "Biscoff Cheesecake Tub",
    category: "cheesecake-tubs",
    price: 280,
    shortDescription: "A shareable biscoff cheesecake tub, rich and creamy.",
    description: "A shareable biscoff cheesecake tub, rich and creamy throughout. Available in Medium and Large.",
    images: [
      {
        src: "/images/products/pistachio-cheesecake-tub.jpg",
        alt: "Biscoff cheesecake tub from Joylicious",
      },
    ],
    variants: [
      { id: "v-medium", label: "Medium", priceModifier: 0 },
      { id: "v-large", label: "Large", priceModifier: 100 },
    ],
  },
  {
    id: "cc-tub-tiramisu",
    slug: "cc-tub-tiramisu",
    name: "Tiramisu Cheesecake Tub",
    category: "cheesecake-tubs",
    price: 280,
    shortDescription: "A shareable tiramisu cheesecake tub, rich and creamy.",
    description: "A shareable tiramisu cheesecake tub, rich and creamy throughout. Available in Medium and Large.",
    images: [
      {
        src: "/images/products/pistachio-cheesecake-tub.jpg",
        alt: "Tiramisu cheesecake tub from Joylicious",
      },
    ],
    variants: [
      { id: "v-medium", label: "Medium", priceModifier: 0 },
      { id: "v-large", label: "Large", priceModifier: 100 },
    ],
  },
  {
    id: "cc-tub-strawberry",
    slug: "cc-tub-strawberry",
    name: "Strawberry Cheesecake Tub",
    category: "cheesecake-tubs",
    price: 270,
    shortDescription: "A shareable strawberry cheesecake tub, rich and creamy.",
    description: "A shareable strawberry cheesecake tub, rich and creamy throughout. Available in Medium and Large.",
    images: [
      {
        src: "/images/products/pistachio-cheesecake-tub.jpg",
        alt: "Strawberry cheesecake tub from Joylicious",
      },
    ],
    variants: [
      { id: "v-medium", label: "Medium", priceModifier: 0 },
      { id: "v-large", label: "Large", priceModifier: 100 },
    ],
  },
  {
    id: "cc-tub-pistachio",
    slug: "cc-tub-pistachio",
    name: "Pistachio Cheesecake Tub",
    category: "cheesecake-tubs",
    price: 300,
    shortDescription: "A shareable pistachio cheesecake tub, rich and creamy.",
    description: "A shareable pistachio cheesecake tub, rich and creamy throughout. Available in Medium and Large.",
    images: [
      {
        src: "/images/products/pistachio-cheesecake-tub.jpg",
        alt: "Pistachio cheesecake tub from Joylicious",
      },
    ],
    variants: [
      { id: "v-medium", label: "Medium", priceModifier: 0 },
      { id: "v-large", label: "Large", priceModifier: 100 },
    ],
    isFeatured: true,
  },
  {
    id: "cc-tub-pineapple",
    slug: "cc-tub-pineapple",
    name: "Pineapple Cheesecake Tub",
    category: "cheesecake-tubs",
    price: 240,
    shortDescription: "A shareable pineapple cheesecake tub, rich and creamy.",
    description: "A shareable pineapple cheesecake tub, rich and creamy throughout. Available in Medium and Large.",
    images: [
      {
        src: "/images/products/pistachio-cheesecake-tub.jpg",
        alt: "Pineapple cheesecake tub from Joylicious",
      },
    ],
    variants: [
      { id: "v-medium", label: "Medium", priceModifier: 0 },
      { id: "v-large", label: "Large", priceModifier: 100 },
    ],
  },
  {
    id: "cc-tub-mango",
    slug: "cc-tub-mango",
    name: "Mango Cheesecake Tub",
    category: "cheesecake-tubs",
    price: 260,
    shortDescription: "A shareable mango cheesecake tub, rich and creamy.",
    description: "A shareable mango cheesecake tub, rich and creamy throughout. Available in Medium and Large.",
    images: [
      {
        src: "/images/products/pistachio-cheesecake-tub.jpg",
        alt: "Mango cheesecake tub from Joylicious",
      },
    ],
    variants: [
      { id: "v-medium", label: "Medium", priceModifier: 0 },
      { id: "v-large", label: "Large", priceModifier: 100 },
    ],
  },
  {
    id: "cc-tub-blueberry",
    slug: "cc-tub-blueberry",
    name: "Blueberry Cheesecake Tub",
    category: "cheesecake-tubs",
    price: 280,
    shortDescription: "A shareable blueberry cheesecake tub, rich and creamy.",
    description: "A shareable blueberry cheesecake tub, rich and creamy throughout. Available in Medium and Large.",
    images: [
      {
        src: "/images/products/pistachio-cheesecake-tub.jpg",
        alt: "Blueberry cheesecake tub from Joylicious",
      },
    ],
    variants: [
      { id: "v-medium", label: "Medium", priceModifier: 0 },
      { id: "v-large", label: "Large", priceModifier: 100 },
    ],
  },
  {
    id: "bento-chocolate-truffle",
    slug: "bento-chocolate-truffle",
    name: "Chocolate Truffle Bento Cake",
    category: "bento-cakes",
    price: 350,
    shortDescription: "A personal-size chocolate truffle bento cake.",
    description: "A personal-size chocolate truffle bento cake, iced and ready for a small celebration.",
    images: [
      {
        src: "/images/products/gold-leaf-chocolate-cake.jpg",
        alt: "Chocolate Truffle bento cake from Joylicious",
      },
    ],
    isFeatured: true,
  },
  {
    id: "bento-pineapple",
    slug: "bento-pineapple",
    name: "Pineapple Bento Cake",
    category: "bento-cakes",
    price: 280,
    shortDescription: "A personal-size pineapple bento cake.",
    description: "A personal-size pineapple bento cake, iced and ready for a small celebration.",
    images: [
      {
        src: "/images/products/mango-loaf-cake.jpg",
        alt: "Pineapple bento cake from Joylicious",
      },
    ],
  },
  {
    id: "bento-strawberry",
    slug: "bento-strawberry",
    name: "Strawberry Bento Cake",
    category: "bento-cakes",
    price: 320,
    shortDescription: "A personal-size strawberry bento cake.",
    description: "A personal-size strawberry bento cake, iced and ready for a small celebration.",
    images: [
      {
        src: "/images/products/pink-shell-bento-cake.jpg",
        alt: "Strawberry bento cake from Joylicious",
      },
    ],
  },
  {
    id: "bento-chocomocha",
    slug: "bento-chocomocha",
    name: "Chocomocha Bento Cake",
    category: "bento-cakes",
    price: 350,
    shortDescription: "A personal-size chocomocha bento cake.",
    description: "A personal-size chocomocha bento cake, iced and ready for a small celebration.",
    images: [
      {
        src: "/images/products/gold-leaf-chocolate-cake.jpg",
        alt: "Chocomocha bento cake from Joylicious",
      },
    ],
  },
  {
    id: "bento-coconut",
    slug: "bento-coconut",
    name: "Coconut Bento Cake",
    category: "bento-cakes",
    price: 280,
    shortDescription: "A personal-size coconut bento cake.",
    description: "A personal-size coconut bento cake, iced and ready for a small celebration.",
    images: [
      {
        src: "/images/products/pink-shell-bento-cake.jpg",
        alt: "Coconut bento cake from Joylicious",
      },
    ],
  },
  {
    id: "bento-blueberry",
    slug: "bento-blueberry",
    name: "Blueberry Bento Cake",
    category: "bento-cakes",
    price: 300,
    shortDescription: "A personal-size blueberry bento cake.",
    description: "A personal-size blueberry bento cake, iced and ready for a small celebration.",
    images: [
      {
        src: "/images/products/purple-ombre-butterfly-cake.jpg",
        alt: "Blueberry bento cake from Joylicious",
      },
    ],
  },
  {
    id: "bento-black-current",
    slug: "bento-black-current",
    name: "Black Current Bento Cake",
    category: "bento-cakes",
    price: 280,
    shortDescription: "A personal-size black current bento cake.",
    description: "A personal-size black current bento cake, iced and ready for a small celebration.",
    images: [
      {
        src: "/images/products/purple-ombre-butterfly-cake.jpg",
        alt: "Black Current bento cake from Joylicious",
      },
    ],
  },
  {
    id: "bento-butterscotch",
    slug: "bento-butterscotch",
    name: "Butterscotch Bento Cake",
    category: "bento-cakes",
    price: 280,
    shortDescription: "A personal-size butterscotch bento cake.",
    description: "A personal-size butterscotch bento cake, iced and ready for a small celebration.",
    images: [
      {
        src: "/images/products/biscoff-caramel-loaf.jpg",
        alt: "Butterscotch bento cake from Joylicious",
      },
    ],
  },
  {
    id: "bento-biscoff",
    slug: "bento-biscoff",
    name: "Biscoff Bento Cake",
    category: "bento-cakes",
    price: 380,
    shortDescription: "A personal-size biscoff bento cake.",
    description: "A personal-size biscoff bento cake, iced and ready for a small celebration.",
    images: [
      {
        src: "/images/products/biscoff-caramel-loaf.jpg",
        alt: "Biscoff bento cake from Joylicious",
      },
    ],
    isFeatured: true,
  },
  {
    id: "cake-chocolate",
    slug: "cake-chocolate",
    name: "Chocolate Cake",
    category: "cakes",
    price: 650,
    shortDescription: "A classic chocolate layered cake.",
    description: "A classic chocolate layered cake. Available in 500g and 1000g.",
    images: [
      {
        src: "/images/products/gold-leaf-chocolate-cake.jpg",
        alt: "Chocolate cake from Joylicious",
      },
    ],
    variants: [
      { id: "v-500g", label: "500g", priceModifier: 0 },
      { id: "v-1000g", label: "1000g", priceModifier: 650 },
    ],
    isFeatured: true,
  },
  {
    id: "cake-pineapple",
    slug: "cake-pineapple",
    name: "Pineapple Cake",
    category: "cakes",
    price: 550,
    shortDescription: "A classic pineapple layered cake.",
    description: "A classic pineapple layered cake. Available in 500g and 1000g.",
    images: [
      {
        src: "/images/products/mango-loaf-cake.jpg",
        alt: "Pineapple cake from Joylicious",
      },
    ],
    variants: [
      { id: "v-500g", label: "500g", priceModifier: 0 },
      { id: "v-1000g", label: "1000g", priceModifier: 550 },
    ],
  },
  {
    id: "cake-strawberry",
    slug: "cake-strawberry",
    name: "Strawberry Cake",
    category: "cakes",
    price: 600,
    shortDescription: "A classic strawberry layered cake.",
    description: "A classic strawberry layered cake. Available in 500g and 1000g.",
    images: [
      {
        src: "/images/products/pink-shell-bento-cake.jpg",
        alt: "Strawberry cake from Joylicious",
      },
    ],
    variants: [
      { id: "v-500g", label: "500g", priceModifier: 0 },
      { id: "v-1000g", label: "1000g", priceModifier: 600 },
    ],
  },
  {
    id: "cake-choco-mocha",
    slug: "cake-choco-mocha",
    name: "Choco-Mocha Cake",
    category: "cakes",
    price: 650,
    shortDescription: "A classic choco-mocha layered cake.",
    description: "A classic choco-mocha layered cake. Available in 500g and 1000g.",
    images: [
      {
        src: "/images/products/gold-leaf-chocolate-cake.jpg",
        alt: "Choco-Mocha cake from Joylicious",
      },
    ],
    variants: [
      { id: "v-500g", label: "500g", priceModifier: 0 },
      { id: "v-1000g", label: "1000g", priceModifier: 650 },
    ],
  },
  {
    id: "cake-strawberry-chocolate",
    slug: "cake-strawberry-chocolate",
    name: "Strawberry-Chocolate Cake",
    category: "cakes",
    price: 650,
    shortDescription: "A classic strawberry-chocolate layered cake.",
    description: "A classic strawberry-chocolate layered cake. Available in 500g and 1000g.",
    images: [
      {
        src: "/images/products/gold-leaf-chocolate-cake.jpg",
        alt: "Strawberry-Chocolate cake from Joylicious",
      },
    ],
    variants: [
      { id: "v-500g", label: "500g", priceModifier: 0 },
      { id: "v-1000g", label: "1000g", priceModifier: 650 },
    ],
  },
  {
    id: "cake-almond-praline",
    slug: "cake-almond-praline",
    name: "Almond-Praline Cake",
    category: "cakes",
    price: 700,
    shortDescription: "A classic almond-praline layered cake.",
    description: "A classic almond-praline layered cake. Available in 500g and 1000g.",
    images: [
      {
        src: "/images/products/gold-leaf-chocolate-cake.jpg",
        alt: "Almond-Praline cake from Joylicious",
      },
    ],
    variants: [
      { id: "v-500g", label: "500g", priceModifier: 0 },
      { id: "v-1000g", label: "1000g", priceModifier: 700 },
    ],
  },
  {
    id: "cake-coconut",
    slug: "cake-coconut",
    name: "Coconut Cake",
    category: "cakes",
    price: 650,
    shortDescription: "A classic coconut layered cake.",
    description: "A classic coconut layered cake. Available in 500g and 1000g.",
    images: [
      {
        src: "/images/products/pink-shell-bento-cake.jpg",
        alt: "Coconut cake from Joylicious",
      },
    ],
    variants: [
      { id: "v-500g", label: "500g", priceModifier: 0 },
      { id: "v-1000g", label: "1000g", priceModifier: 650 },
    ],
  },
  {
    id: "cake-blueberry",
    slug: "cake-blueberry",
    name: "Blueberry Cake",
    category: "cakes",
    price: 650,
    shortDescription: "A classic blueberry layered cake.",
    description: "A classic blueberry layered cake. Available in 500g and 1000g.",
    images: [
      {
        src: "/images/products/purple-ombre-butterfly-cake.jpg",
        alt: "Blueberry cake from Joylicious",
      },
    ],
    variants: [
      { id: "v-500g", label: "500g", priceModifier: 0 },
      { id: "v-1000g", label: "1000g", priceModifier: 650 },
    ],
  },
  {
    id: "cake-black-current",
    slug: "cake-black-current",
    name: "Black Current Cake",
    category: "cakes",
    price: 600,
    shortDescription: "A classic black current layered cake.",
    description: "A classic black current layered cake. Available in 500g and 1000g.",
    images: [
      {
        src: "/images/products/purple-ombre-butterfly-cake.jpg",
        alt: "Black Current cake from Joylicious",
      },
    ],
    variants: [
      { id: "v-500g", label: "500g", priceModifier: 0 },
      { id: "v-1000g", label: "1000g", priceModifier: 600 },
    ],
  },
  {
    id: "cake-butterscotch",
    slug: "cake-butterscotch",
    name: "Butterscotch Cake",
    category: "cakes",
    price: 600,
    shortDescription: "A classic butterscotch layered cake.",
    description: "A classic butterscotch layered cake. Available in 500g and 1000g.",
    images: [
      {
        src: "/images/products/biscoff-caramel-loaf.jpg",
        alt: "Butterscotch cake from Joylicious",
      },
    ],
    variants: [
      { id: "v-500g", label: "500g", priceModifier: 0 },
      { id: "v-1000g", label: "1000g", priceModifier: 600 },
    ],
  },
  {
    id: "cake-biscoff",
    slug: "cake-biscoff",
    name: "Biscoff Cake",
    category: "cakes",
    price: 700,
    shortDescription: "A classic biscoff layered cake.",
    description: "A classic biscoff layered cake. Available in 500g and 1000g.",
    images: [
      {
        src: "/images/products/biscoff-caramel-loaf.jpg",
        alt: "Biscoff cake from Joylicious",
      },
    ],
    variants: [
      { id: "v-500g", label: "500g", priceModifier: 0 },
      { id: "v-1000g", label: "1000g", priceModifier: 700 },
    ],
  },
  {
    id: "cookie-biscoff",
    slug: "cookie-biscoff",
    name: "Biscoff Cookies",
    category: "cookies",
    price: 400,
    shortDescription: "A 2500g pack of biscoff cookies.",
    description: "A 2500g pack of biscoff cookies, baked fresh.",
    images: [
      {
        src: "https://images.unsplash.com/photo-1571165841024-2ce92069301d?w=1000&q=80&auto=format&fit=crop",
        alt: "Biscoff cookies from Joylicious",
      },
    ],
    isFeatured: true,
  },
  {
    id: "cookie-coffee-butter",
    slug: "cookie-coffee-butter",
    name: "Coffee Butter Cookies",
    category: "cookies",
    price: 350,
    shortDescription: "A 2500g pack of coffee butter cookies.",
    description: "A 2500g pack of coffee butter cookies, baked fresh.",
    images: [
      {
        src: "https://images.unsplash.com/photo-1571165841024-2ce92069301d?w=1000&q=80&auto=format&fit=crop",
        alt: "Coffee Butter cookies from Joylicious",
      },
    ],
  },
  {
    id: "cookie-choco-chip",
    slug: "cookie-choco-chip",
    name: "Choco-Chip Cookies",
    category: "cookies",
    price: 300,
    shortDescription: "A 2500g pack of choco-chip cookies.",
    description: "A 2500g pack of choco-chip cookies, baked fresh.",
    images: [
      {
        src: "https://images.unsplash.com/photo-1571165841024-2ce92069301d?w=1000&q=80&auto=format&fit=crop",
        alt: "Choco-Chip cookies from Joylicious",
      },
    ],
  },
  {
    id: "cookie-dry-fruit",
    slug: "cookie-dry-fruit",
    name: "Dry Fruit Cookies",
    category: "cookies",
    price: 350,
    shortDescription: "A 2500g pack of dry fruit cookies.",
    description: "A 2500g pack of dry fruit cookies, baked fresh.",
    images: [
      {
        src: "https://images.unsplash.com/photo-1571165841024-2ce92069301d?w=1000&q=80&auto=format&fit=crop",
        alt: "Dry Fruit cookies from Joylicious",
      },
    ],
  },
  {
    id: "cookie-nutella",
    slug: "cookie-nutella",
    name: "Nutella Cookies",
    category: "cookies",
    price: 400,
    shortDescription: "A 2500g pack of nutella cookies.",
    description: "A 2500g pack of nutella cookies, baked fresh.",
    images: [
      {
        src: "https://images.unsplash.com/photo-1571165841024-2ce92069301d?w=1000&q=80&auto=format&fit=crop",
        alt: "Nutella cookies from Joylicious",
      },
    ],
  },
  {
    id: "tart-chocobliss",
    slug: "tart-chocobliss",
    name: "Chocobliss Tart",
    category: "tarts",
    price: 120,
    shortDescription: "A chocobliss tart with a crisp base.",
    description: "A chocobliss tart with a crisp base. Available in Small and Medium.",
    images: [
      {
        src: "https://images.unsplash.com/photo-1670819916757-e8d5935a6c65?w=1000&q=80&auto=format&fit=crop",
        alt: "Chocobliss tart from Joylicious",
      },
    ],
    variants: [
      { id: "v-small", label: "Small", priceModifier: 0 },
      { id: "v-medium", label: "Medium", priceModifier: 60 },
    ],
  },
  {
    id: "tart-fruit-punch",
    slug: "tart-fruit-punch",
    name: "Fruit Punch Tart",
    category: "tarts",
    price: 120,
    shortDescription: "A fruit punch tart with a crisp base.",
    description: "A fruit punch tart with a crisp base. Available in Small and Medium.",
    images: [
      {
        src: "https://images.unsplash.com/photo-1670819916757-e8d5935a6c65?w=1000&q=80&auto=format&fit=crop",
        alt: "Fruit Punch tart from Joylicious",
      },
    ],
    variants: [
      { id: "v-small", label: "Small", priceModifier: 0 },
      { id: "v-medium", label: "Medium", priceModifier: 60 },
    ],
  },
  {
    id: "tart-biscoff",
    slug: "tart-biscoff",
    name: "Biscoff Tart",
    category: "tarts",
    price: 140,
    shortDescription: "A biscoff tart with a crisp base.",
    description: "A biscoff tart with a crisp base. Available in Small and Medium.",
    images: [
      {
        src: "https://images.unsplash.com/photo-1670819916757-e8d5935a6c65?w=1000&q=80&auto=format&fit=crop",
        alt: "Biscoff tart from Joylicious",
      },
    ],
    variants: [
      { id: "v-small", label: "Small", priceModifier: 0 },
      { id: "v-medium", label: "Medium", priceModifier: 60 },
    ],
  },
  {
    id: "tart-strawberry",
    slug: "tart-strawberry",
    name: "Strawberry Tart",
    category: "tarts",
    price: 120,
    shortDescription: "A strawberry tart with a crisp base.",
    description: "A strawberry tart with a crisp base. Available in Small and Medium.",
    images: [
      {
        src: "https://images.unsplash.com/photo-1670819916757-e8d5935a6c65?w=1000&q=80&auto=format&fit=crop",
        alt: "Strawberry tart from Joylicious",
      },
    ],
    variants: [
      { id: "v-small", label: "Small", priceModifier: 0 },
      { id: "v-medium", label: "Medium", priceModifier: 60 },
    ],
  },
  {
    id: "tart-pineapple",
    slug: "tart-pineapple",
    name: "Pineapple Tart",
    category: "tarts",
    price: 120,
    shortDescription: "A pineapple tart with a crisp base.",
    description: "A pineapple tart with a crisp base. Available in Small and Medium.",
    images: [
      {
        src: "https://images.unsplash.com/photo-1670819916757-e8d5935a6c65?w=1000&q=80&auto=format&fit=crop",
        alt: "Pineapple tart from Joylicious",
      },
    ],
    variants: [
      { id: "v-small", label: "Small", priceModifier: 0 },
      { id: "v-medium", label: "Medium", priceModifier: 60 },
    ],
  },
  {
    id: "tart-blueberry",
    slug: "tart-blueberry",
    name: "Blueberry Tart",
    category: "tarts",
    price: 140,
    shortDescription: "A blueberry tart with a crisp base.",
    description: "A blueberry tart with a crisp base. Available in Small and Medium.",
    images: [
      {
        src: "https://images.unsplash.com/photo-1670819916757-e8d5935a6c65?w=1000&q=80&auto=format&fit=crop",
        alt: "Blueberry tart from Joylicious",
      },
    ],
    variants: [
      { id: "v-small", label: "Small", priceModifier: 0 },
      { id: "v-medium", label: "Medium", priceModifier: 60 },
    ],
  },
  {
    id: "cheesecake-4-in-1",
    slug: "cheesecake-4-in-1",
    name: "4 in 1 Cheesecake",
    category: "cheesecakes",
    price: 1200,
    shortDescription: "A baked 4 in 1 cheesecake.",
    description: "A baked 4 in 1 cheesecake. Available in 600g and 1200g.",
    images: [
      {
        src: "/images/products/mixed-cheesecake-wheel.jpg",
        alt: "4 in 1 cheesecake from Joylicious",
      },
    ],
    variants: [
      { id: "v-600g", label: "600g", priceModifier: 0 },
      { id: "v-1200g", label: "1200g", priceModifier: 1000 },
    ],
    isFeatured: true,
  },
  {
    id: "cheesecake-biscoff",
    slug: "cheesecake-biscoff",
    name: "Biscoff Cheesecake",
    category: "cheesecakes",
    price: 1000,
    shortDescription: "A baked biscoff cheesecake.",
    description: "A baked biscoff cheesecake. Available in 600g and 1200g.",
    images: [
      {
        src: "/images/products/mixed-cheesecake-wheel.jpg",
        alt: "Biscoff cheesecake from Joylicious",
      },
    ],
    variants: [
      { id: "v-600g", label: "600g", priceModifier: 0 },
      { id: "v-1200g", label: "1200g", priceModifier: 1000 },
    ],
  },
  {
    id: "cheesecake-tiramisu",
    slug: "cheesecake-tiramisu",
    name: "Tiramisu Cheesecake",
    category: "cheesecakes",
    price: 1000,
    shortDescription: "A baked tiramisu cheesecake.",
    description: "A baked tiramisu cheesecake. Available in 600g and 1200g.",
    images: [
      {
        src: "/images/products/mixed-cheesecake-wheel.jpg",
        alt: "Tiramisu cheesecake from Joylicious",
      },
    ],
    variants: [
      { id: "v-600g", label: "600g", priceModifier: 0 },
      { id: "v-1200g", label: "1200g", priceModifier: 1000 },
    ],
  },
  {
    id: "cheesecake-strawberry",
    slug: "cheesecake-strawberry",
    name: "Strawberry Cheesecake",
    category: "cheesecakes",
    price: 1000,
    shortDescription: "A baked strawberry cheesecake.",
    description: "A baked strawberry cheesecake. Available in 600g and 1200g.",
    images: [
      {
        src: "/images/products/mixed-cheesecake-wheel.jpg",
        alt: "Strawberry cheesecake from Joylicious",
      },
    ],
    variants: [
      { id: "v-600g", label: "600g", priceModifier: 0 },
      { id: "v-1200g", label: "1200g", priceModifier: 1000 },
    ],
  },
  {
    id: "cheesecake-pistachio",
    slug: "cheesecake-pistachio",
    name: "Pistachio Cheesecake",
    category: "cheesecakes",
    price: 1200,
    shortDescription: "A baked pistachio cheesecake.",
    description: "A baked pistachio cheesecake. Available in 600g and 1200g.",
    images: [
      {
        src: "/images/products/sliced-pistachio-choco-biscoff-cake.jpg",
        alt: "Pistachio cheesecake from Joylicious",
      },
    ],
    variants: [
      { id: "v-600g", label: "600g", priceModifier: 0 },
      { id: "v-1200g", label: "1200g", priceModifier: 1000 },
    ],
    isFeatured: true,
  },
  {
    id: "cheesecake-snickers",
    slug: "cheesecake-snickers",
    name: "Snickers Cheesecake",
    category: "cheesecakes",
    price: 1000,
    shortDescription: "A baked snickers cheesecake.",
    description: "A baked snickers cheesecake. Available in 600g and 1200g.",
    images: [
      {
        src: "/images/products/mixed-cheesecake-wheel.jpg",
        alt: "Snickers cheesecake from Joylicious",
      },
    ],
    variants: [
      { id: "v-600g", label: "600g", priceModifier: 0 },
      { id: "v-1200g", label: "1200g", priceModifier: 1000 },
    ],
  },
  {
    id: "cheesecake-mango",
    slug: "cheesecake-mango",
    name: "Mango Cheesecake",
    category: "cheesecakes",
    price: 1000,
    shortDescription: "A baked mango cheesecake.",
    description: "A baked mango cheesecake. Available in 600g and 1200g.",
    images: [
      {
        src: "/images/products/mixed-cheesecake-wheel.jpg",
        alt: "Mango cheesecake from Joylicious",
      },
    ],
    variants: [
      { id: "v-600g", label: "600g", priceModifier: 0 },
      { id: "v-1200g", label: "1200g", priceModifier: 1000 },
    ],
  },
  {
    id: "cheesecake-blueberry",
    slug: "cheesecake-blueberry",
    name: "Blueberry Cheesecake",
    category: "cheesecakes",
    price: 1000,
    shortDescription: "A baked blueberry cheesecake.",
    description: "A baked blueberry cheesecake. Available in 600g and 1200g.",
    images: [
      {
        src: "/images/products/mixed-cheesecake-wheel.jpg",
        alt: "Blueberry cheesecake from Joylicious",
      },
    ],
    variants: [
      { id: "v-600g", label: "600g", priceModifier: 0 },
      { id: "v-1200g", label: "1200g", priceModifier: 1000 },
    ],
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