"use client";

import { ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/cart-context";

export function CartIconButton({ className }: { className?: string }) {
  const { itemCount, openDrawer, isHydrated } = useCart();
  const displayCount = isHydrated ? itemCount : 0;

  return (
    <button
      type="button"
      onClick={openDrawer}
      className={`relative inline-flex items-center justify-center rounded-full p-2.5 text-choc-800 hover:bg-beige transition-colors ${className || ""}`}
      aria-label={`Open cart${displayCount > 0 ? `, ${displayCount} item${displayCount === 1 ? "" : "s"}` : ""}`}
    >
      <ShoppingBag className="w-5 h-5" aria-hidden="true" />
      {displayCount > 0 && (
        <span
          className="absolute -top-0.5 -right-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-pink-500 px-1 text-[11px] font-bold text-white"
          aria-hidden="true"
        >
          {displayCount > 99 ? "99+" : displayCount}
        </span>
      )}
    </button>
  );
}
