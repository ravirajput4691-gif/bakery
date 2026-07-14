"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { Product } from "@/types";
import { formatPrice, buildCartLineId } from "@/lib/utils";
import { useCart } from "@/lib/cart-context";
import { Button } from "@/components/ui/Button";

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();

  function handleAddToCart(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: product.images[0]?.src ?? "",
      unitPrice: product.price,
      quantity: 1,
      lineId: buildCartLineId(product.id),
    });
  }

  return (
    <article className="group relative flex flex-col rounded-3xl bg-warm-white border border-beige-dark/70 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden">
      <Link href={`/products/${product.slug}`} className="block">
        <div className="relative aspect-square overflow-hidden bg-beige">
          <Image
            src={product.images[0]?.src ?? ""}
            alt={product.images[0]?.alt ?? product.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <span className="absolute top-3 left-3 rounded-full bg-warm-white/90 backdrop-blur px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-choc-700 capitalize">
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
            >
              <ShoppingBag className="w-4 h-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
}
