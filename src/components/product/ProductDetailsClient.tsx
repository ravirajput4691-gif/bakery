"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ShoppingBag, MessageSquareText, Check } from "lucide-react";
import { Product } from "@/types";
import { formatPrice, buildCartLineId } from "@/lib/utils";
import { useCart } from "@/lib/cart-context";
import { Button } from "@/components/ui/Button";
import { QuantitySelector } from "@/components/product/QuantitySelector";
import { TextAreaField } from "@/components/ui/FormFields";
import { cn } from "@/lib/utils";

export function ProductDetailsClient({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedVariantId, setSelectedVariantId] = useState(
    product.variants?.[0]?.id
  );
  const [quantity, setQuantity] = useState(1);
  const [specialInstructions, setSpecialInstructions] = useState("");
  const [justAdded, setJustAdded] = useState(false);

  const selectedVariant = product.variants?.find((v) => v.id === selectedVariantId);
  const unitPrice = product.price + (selectedVariant?.priceModifier ?? 0);

  const activeImage = product.images[activeImageIndex] ?? product.images[0];

  const enquiryMessage = useMemo(() => {
    const variantText = selectedVariant ? ` (${selectedVariant.label})` : "";
    return `Hi Cupins, I'd like to enquire about: ${product.name}${variantText}, Qty: ${quantity}.`;
  }, [product.name, selectedVariant, quantity]);

  function handleAddToCart() {
    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: product.images[0]?.src ?? "",
      unitPrice,
      quantity,
      variantLabel: selectedVariant?.label,
      specialInstructions: specialInstructions.trim() || undefined,
      lineId: buildCartLineId(product.id, selectedVariant?.id, specialInstructions),
    });
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 2000);
  }

  return (
    <div className="grid md:grid-cols-2 gap-10 lg:gap-16">
      {/* Image gallery */}
      <div>
        <div className="relative aspect-square rounded-3xl overflow-hidden bg-beige shadow-sm">
          <Image
            src={activeImage?.src ?? ""}
            alt={activeImage?.alt ?? product.name}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
        {product.images.length > 1 && (
          <div className="mt-4 flex gap-3" role="tablist" aria-label="Product images">
            {product.images.map((img, index) => (
              <button
                key={img.src}
                type="button"
                role="tab"
                aria-selected={index === activeImageIndex}
                onClick={() => setActiveImageIndex(index)}
                className={cn(
                  "relative w-20 h-20 rounded-2xl overflow-hidden border-2 transition-colors shrink-0",
                  index === activeImageIndex ? "border-choc-800" : "border-transparent"
                )}
              >
                <Image src={img.src} alt={img.alt} fill sizes="80px" className="object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Details */}
      <div>
        <span className="inline-block text-xs font-semibold uppercase tracking-wide text-pink-700 bg-pink-100 rounded-full px-3 py-1 capitalize">
          {product.category.replace("-", " ")}
        </span>
        <h1 className="font-display text-3xl md:text-4xl text-choc-900 mt-3">
          {product.name}
        </h1>
        <p className="mt-3 text-choc-600 leading-relaxed">{product.description}</p>

        <div className="mt-6 flex items-baseline gap-2">
          <span
            className="font-display text-3xl text-choc-900"
            title="Editable sample price"
          >
            {formatPrice(unitPrice)}
          </span>
          {selectedVariant && (
            <span className="text-sm text-choc-500">/ {selectedVariant.label}</span>
          )}
        </div>

        {product.variants && product.variants.length > 0 && (
          <div className="mt-6">
            <span className="block text-sm font-semibold text-choc-800 mb-2">
              {product.category === "custom-cakes" || product.isCustomisable
                ? "Cake Size"
                : "Size / Variation"}
            </span>
            <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Select size">
              {product.variants.map((variant) => {
                const isSelected = variant.id === selectedVariantId;
                return (
                  <button
                    key={variant.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => setSelectedVariantId(variant.id)}
                    className={cn(
                      "rounded-xl border-2 px-4 py-2 text-sm font-medium transition-colors",
                      isSelected
                        ? "border-choc-800 bg-choc-800 text-warm-white"
                        : "border-beige-dark bg-warm-white text-choc-800 hover:border-choc-500"
                    )}
                  >
                    {variant.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <div className="mt-6">
          <QuantitySelector quantity={quantity} onChange={setQuantity} />
        </div>

        <div className="mt-6">
          <TextAreaField
            label="Special Instructions"
            name="specialInstructions"
            placeholder="Any special requests for this item (optional)"
            value={specialInstructions}
            onChange={(e) => setSpecialInstructions(e.target.value)}
            rows={3}
          />
        </div>

        <div className="mt-8 flex flex-col sm:flex-row gap-3">
          <Button onClick={handleAddToCart} size="lg" className="flex-1">
            {justAdded ? (
              <>
                <Check className="w-4 h-4" aria-hidden="true" />
                Added to Cart
              </>
            ) : (
              <>
                <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                Add to Cart
              </>
            )}
          </Button>
          <Button
            href={`/order-enquiry?product=${encodeURIComponent(enquiryMessage)}`}
            variant="outline"
            size="lg"
            className="flex-1"
          >
            <MessageSquareText className="w-4 h-4" aria-hidden="true" />
            Order Enquiry
          </Button>
        </div>

        <p className="mt-4 text-xs text-choc-500">
          Price shown is sample content and can be edited in the product data file.
        </p>

        <div className="mt-6">
          <Link
            href="/products"
            className="text-sm font-medium text-choc-700 hover:text-pink-700 transition-colors"
          >
            &larr; Back to all products
          </Link>
        </div>
      </div>
    </div>
  );
}
