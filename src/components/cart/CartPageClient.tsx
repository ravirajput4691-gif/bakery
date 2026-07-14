"use client";

import Image from "next/image";
import Link from "next/link";
import { Trash2, Minus, Plus, ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/Feedback";
import { SectionHeading } from "@/components/ui/Feedback";

export function CartPageClient() {
  const { items, updateQuantity, removeItem, subtotal, clearCart, isHydrated } = useCart();

  if (!isHydrated) {
    return (
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-16 text-center text-choc-500">
        Loading your cart…
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-16">
        <EmptyState
          title="Your cart is empty"
          description="Looks like you haven't added anything yet. Browse our products to get started."
          action={<Button href="/products">Explore Products</Button>}
        />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12 md:py-16">
      <SectionHeading align="left" title="Your Cart" className="mb-8" />

      <div className="grid lg:grid-cols-3 gap-10">
        <ul className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <li
              key={item.id}
              className="flex gap-4 rounded-2xl border border-beige-dark/70 bg-warm-white p-4"
            >
              <div className="relative w-24 h-24 sm:w-28 sm:h-28 shrink-0 rounded-xl overflow-hidden bg-beige">
                <Image
                  src={item.image}
                  alt=""
                  fill
                  sizes="112px"
                  className="object-cover"
                />
              </div>

              <div className="flex-1 min-w-0 flex flex-col">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <Link
                      href={`/products/${item.slug}`}
                      className="font-display text-lg text-choc-900 hover:text-pink-700 transition-colors line-clamp-1"
                    >
                      {item.name}
                    </Link>
                    {item.variantLabel && (
                      <p className="text-sm text-choc-600 mt-0.5">{item.variantLabel}</p>
                    )}
                    {item.specialInstructions && (
                      <p className="text-xs text-choc-500 mt-1 line-clamp-2">
                        Note: {item.specialInstructions}
                      </p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => removeItem(item.id)}
                    className="shrink-0 p-2 rounded-full text-choc-500 hover:text-red-600 hover:bg-red-50 transition-colors"
                    aria-label={`Remove ${item.name} from cart`}
                  >
                    <Trash2 className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>

                <div className="mt-auto flex items-center justify-between pt-3">
                  <div
                    className="flex items-center gap-1 border border-beige-dark rounded-full"
                    role="group"
                    aria-label={`Quantity for ${item.name}`}
                  >
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="p-2 text-choc-700 hover:bg-beige rounded-full transition-colors"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                    <span className="w-8 text-center text-sm font-medium" aria-live="polite">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="p-2 text-choc-700 hover:bg-beige rounded-full transition-colors"
                      aria-label="Increase quantity"
                    >
                      <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                  <span className="font-display text-lg text-choc-900">
                    {formatPrice(item.unitPrice * item.quantity)}
                  </span>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <div className="lg:col-span-1">
          <div className="rounded-3xl border border-beige-dark/70 bg-warm-white p-6 sticky top-24">
            <h2 className="font-display text-2xl text-choc-900 mb-5 flex items-center gap-2">
              <ShoppingBag className="w-5 h-5" aria-hidden="true" />
              Order Summary
            </h2>
            <div className="flex items-center justify-between text-choc-700 mb-2">
              <span>Items</span>
              <span>{items.reduce((sum, i) => sum + i.quantity, 0)}</span>
            </div>
            <div className="flex items-center justify-between text-choc-900 font-semibold text-lg pt-3 border-t border-beige-dark">
              <span>Subtotal</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <p className="text-xs text-choc-500 mt-2">
              Final pricing will be confirmed when we respond to your order enquiry.
            </p>

            <div className="mt-6 space-y-3">
              <Button href="/order-enquiry" size="lg" className="w-full">
                Proceed to Order Enquiry
              </Button>
              <Button href="/products" variant="outline" size="lg" className="w-full">
                Continue Shopping
              </Button>
              <button
                type="button"
                onClick={clearCart}
                className="w-full text-center text-xs text-choc-500 hover:text-red-600 transition-colors py-1"
              >
                Clear cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
