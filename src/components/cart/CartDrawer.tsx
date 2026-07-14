"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { X, Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/cart-context";
import { formatPrice, cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

export function CartDrawer() {
  const { items, isDrawerOpen, closeDrawer, updateQuantity, removeItem, subtotal, clearCart } =
    useCart();
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isDrawerOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") closeDrawer();
    }
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isDrawerOpen, closeDrawer]);

  return (
    <div
      className={cn("fixed inset-0 z-50", isDrawerOpen ? "pointer-events-auto" : "pointer-events-none")}
      aria-hidden={!isDrawerOpen}
    >
      <div
        className={cn(
          "absolute inset-0 bg-choc-900/50 transition-opacity duration-300",
          isDrawerOpen ? "opacity-100" : "opacity-0"
        )}
        onClick={closeDrawer}
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
        className={cn(
          "absolute right-0 top-0 h-full w-full sm:w-[420px] bg-warm-white shadow-2xl flex flex-col transition-transform duration-300",
          isDrawerOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-beige-dark">
          <h2 className="font-display text-2xl text-choc-900 flex items-center gap-2">
            <ShoppingBag className="w-5 h-5" aria-hidden="true" />
            Your Cart
          </h2>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={closeDrawer}
            className="rounded-full p-2 text-choc-800 hover:bg-beige transition-colors"
            aria-label="Close cart"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
            <ShoppingBag className="w-12 h-12 text-choc-500/50 mb-4" aria-hidden="true" />
            <p className="font-display text-xl text-choc-800 mb-2">Your cart is empty</p>
            <p className="text-sm text-choc-600 mb-6">
              Browse our products and add something delicious.
            </p>
            <Button href="/products" onClick={closeDrawer}>
              Explore Products
            </Button>
          </div>
        ) : (
          <>
            <ul className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
              {items.map((item) => (
                <li key={item.id} className="flex gap-3 pb-4 border-b border-beige-dark/60">
                  <div className="relative w-20 h-20 shrink-0 rounded-xl overflow-hidden bg-beige">
                    <Image
                      src={item.image}
                      alt=""
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <Link
                          href={`/products/${item.slug}`}
                          onClick={closeDrawer}
                          className="text-sm font-semibold text-choc-900 hover:text-pink-700 transition-colors line-clamp-2"
                        >
                          {item.name}
                        </Link>
                        {item.variantLabel && (
                          <p className="text-xs text-choc-600 mt-0.5">{item.variantLabel}</p>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        className="shrink-0 p-1.5 rounded-full text-choc-500 hover:text-red-600 hover:bg-red-50 transition-colors"
                        aria-label={`Remove ${item.name} from cart`}
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between mt-2">
                      <div
                        className="flex items-center gap-1 border border-beige-dark rounded-full"
                        role="group"
                        aria-label={`Quantity for ${item.name}`}
                      >
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="p-1.5 text-choc-700 hover:bg-beige rounded-full transition-colors"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                        <span className="w-6 text-center text-sm font-medium" aria-live="polite">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="p-1.5 text-choc-700 hover:bg-beige rounded-full transition-colors"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                      <span className="text-sm font-semibold text-choc-900">
                        {formatPrice(item.unitPrice * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="border-t border-beige-dark px-5 py-5 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-choc-700 font-medium">Subtotal</span>
                <span className="text-xl font-display text-choc-900">
                  {formatPrice(subtotal)}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <Button variant="outline" onClick={closeDrawer} href="/products">
                  Continue Shopping
                </Button>
                <Button href="/order-enquiry" onClick={closeDrawer}>
                  Order Enquiry
                </Button>
              </div>
              <button
                type="button"
                onClick={clearCart}
                className="w-full text-center text-xs text-choc-500 hover:text-red-600 transition-colors py-1"
              >
                Clear cart
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
