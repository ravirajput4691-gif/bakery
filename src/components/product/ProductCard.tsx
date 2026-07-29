"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ShoppingBag, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Product } from "@/types";
import { formatPrice, buildCartLineId } from "@/lib/utils";
import { useCart } from "@/lib/cart-context";
import { Button } from "@/components/ui/Button";

interface Ripple {
  id: number;
  x: number;
  y: number;
}

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const [justAdded, setJustAdded] = useState(false);

  function handleAddToCart(e: React.MouseEvent<HTMLButtonElement>) {
    e.preventDefault();
    e.stopPropagation();

    const rect = e.currentTarget.getBoundingClientRect();
    const id = Date.now();
    setRipples((prev) => [...prev, { id, x: e.clientX - rect.left, y: e.clientY - rect.top }]);
    setTimeout(() => setRipples((prev) => prev.filter((r) => r.id !== id)), 600);

    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: product.images[0]?.src ?? "",
      unitPrice: product.price,
      quantity: 1,
      lineId: buildCartLineId(product.id),
    });

    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1400);
  }

  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 300, damping: 24 }}
      className="glass-surface glow-border-hover group relative flex flex-col rounded-3xl shadow-sm hover:shadow-2xl overflow-hidden"
    >
      <Link href={`/products/${product.slug}`} className="block">
        <div className="relative aspect-square overflow-hidden bg-beige">
          <Image
            src={product.images[0]?.src ?? ""}
            alt={product.images[0]?.alt ?? product.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-choc-900/25 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <span className="absolute top-3 left-3 rounded-full glass-surface px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-choc-700 capitalize">
            {product.category.replace("-", " ")}
          </span>
        </div>
      </Link>

      <div className="flex flex-col flex-1 p-4 md:p-5">
        <Link href={`/products/${product.slug}`}>
          <h3 className="font-display text-lg md:text-xl text-choc-900 leading-snug line-clamp-1 hover:text-pink-700 transition-colors">
            {product.name}
          </h3>
        </Link>
        <p className="mt-1 text-sm text-choc-600 line-clamp-2 flex-1">
          {product.shortDescription}
        </p>

        <div className="mt-4 flex items-center justify-between gap-2">
          <span className="font-display text-xl text-choc-900" title="Editable sample price">
            {formatPrice(product.price)}
          </span>
          <div className="flex items-center gap-2">
            <Button href={`/products/${product.slug}`} variant="outline" size="sm">
              View
            </Button>
            <Button
              onClick={handleAddToCart}
              size="icon"
              aria-label={`Add ${product.name} to cart`}
              title="Add to cart"
              className="relative overflow-hidden"
            >
              <AnimatePresence>
                {ripples.map((r) => (
                  <motion.span
                    key={r.id}
                    initial={{ scale: 0, opacity: 0.5 }}
                    animate={{ scale: 4, opacity: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    style={{ left: r.x, top: r.y }}
                    className="absolute w-4 h-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-warm-white/70 pointer-events-none"
                  />
                ))}
              </AnimatePresence>
              {justAdded ? (
                <Check className="w-4 h-4" aria-hidden="true" />
              ) : (
                <ShoppingBag className="w-4 h-4" aria-hidden="true" />
              )}
            </Button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
