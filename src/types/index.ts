export type ProductCategorySlug =
  | "cakes"
  | "bento-cakes"
  | "cheesecakes"
  | "cheesecake-shots"
  | "cheesecake-tubs"
  | "mousse"
  | "brownies"
  | "cookies"
  | "tarts";

export interface ProductCategory {
  slug: ProductCategorySlug;
  name: string;
  description: string;
  image: string;
}

export interface ProductVariant {
  id: string;
  label: string; // e.g. "0.5 kg", "1 kg", "Half Dozen"
  priceModifier: number; // added to base price
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  description: string;
  shortDescription: string;
  category: ProductCategorySlug;
  price: number; // EDITABLE sample price
  images: { src: string; alt: string }[];
  variants?: ProductVariant[];
  isFeatured?: boolean;
  isCustomisable?: boolean;
  tags?: string[];
}

export interface CartItem {
  id: string; // unique cart line id (product + variant + instructions hash)
  productId: string;
  slug: string;
  name: string;
  image: string;
  unitPrice: number;
  quantity: number;
  variantLabel?: string;
  specialInstructions?: string;
}

export interface OrderEnquiryPayload {
  name: string;
  mobile: string;
  email: string;
  productDetails: string;
  quantity: string;
  preferredDate: string;
  fulfilment: "delivery" | "pickup";
  specialInstructions?: string;
  cartSummary?: {
    id: string;
    name: string;
    variantLabel?: string;
    quantity: number;
    unitPrice: number;
  }[];
  // Honeypot field for basic bot protection
  website?: string;
}

export interface ContactPayload {
  name: string;
  email: string;
  mobile: string;
  subject: string;
  message: string;
  website?: string; // honeypot
}

export interface CustomCakeOrderPayload {
  name: string;
  mobile: string;
  email: string;
  occasion: string;
  size: string;
  flavour: string;
  designPreference: string;
  messageOnCake?: string;
  preferredDate: string;
  additionalInstructions?: string;
  website?: string; // honeypot
}

export interface ApiSuccessResponse<T = unknown> {
  success: true;
  message: string;
  data?: T;
}

export interface ApiErrorResponse {
  success: false;
  message: string;
  errors?: Record<string, string>;
}

export type ApiResponse<T = unknown> = ApiSuccessResponse<T> | ApiErrorResponse;
