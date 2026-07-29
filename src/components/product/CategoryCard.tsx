import Image from "next/image";
import Link from "next/link";
import { ProductCategory } from "@/types";

export function CategoryCard({ category }: { category: ProductCategory }) {
  return (
    <Link
      href={`/products?category=${category.slug}`}
      className="glass-surface glow-border-hover group relative flex flex-col items-center text-center rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
    >
      <div className="relative w-full aspect-[4/3] overflow-hidden bg-beige">
        <Image
          src={category.image}
          alt={`${category.name} category`}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
          className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-choc-900/60 via-choc-900/0 to-transparent" />
        <span className="absolute bottom-3 left-0 right-0 font-display text-xl md:text-2xl text-warm-white drop-shadow-sm">
          {category.name}
        </span>
      </div>
    </Link>
  );
}
