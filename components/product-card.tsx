import Link from "next/link";
import { Star } from "lucide-react";
import { formatINR } from "@/lib/utils";
import type { Product } from "@/lib/data";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className="group flex flex-col rounded-2xl border border-leaf-100 bg-white p-5 transition-all hover:-translate-y-1 hover:shadow-lg"
    >
      <div className="relative flex aspect-square items-center justify-center rounded-xl bg-leaf-50 text-6xl">
        {product.image}
        {product.bestseller && (
          <span className="absolute left-2 top-2 rounded-full bg-gold-400 px-2 py-0.5 text-[10px] font-bold uppercase text-leaf-950">
            Bestseller
          </span>
        )}
      </div>
      <div className="mt-4 flex-1">
        <h3 className="font-bold text-leaf-900">{product.name}</h3>
        <p className="font-deva text-sm text-earth-600">{product.nameMr}</p>
        <p className="mt-1 text-sm text-leaf-900/60">{product.tagline}</p>
      </div>
      <div className="mt-3 flex items-center gap-1 text-sm">
        <Star className="h-4 w-4 fill-gold-400 text-gold-400" />
        <span className="font-semibold text-leaf-900">{product.rating}</span>
        <span className="text-leaf-900/50">({product.reviews.toLocaleString("en-IN")})</span>
      </div>
      <div className="mt-3 flex items-center justify-between">
        <span className="text-lg font-extrabold text-leaf-700">
          {formatINR(product.price)}
          <span className="text-xs font-medium text-leaf-900/50"> / {product.unit}</span>
        </span>
        <span className="rounded-full bg-leaf-600 px-3 py-1.5 text-xs font-semibold text-white group-hover:bg-leaf-700">
          View
        </span>
      </div>
    </Link>
  );
}
