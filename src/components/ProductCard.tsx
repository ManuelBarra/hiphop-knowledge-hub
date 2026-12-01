import Link from "next/link";
import { Product } from "@/lib/types";
import ProductMockup from "./ProductMockup";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/productos/${product.slug}`}
      className="group flex flex-col overflow-hidden rounded-lg border border-white/10 bg-white/5 transition hover:border-white/30"
    >
      <ProductMockup
        name={product.name}
        from={product.accentFrom}
        to={product.accentTo}
        className="aspect-square text-lg transition group-hover:scale-[1.02]"
      />
      <div className="flex flex-1 flex-col gap-1 p-4">
        <h3 className="font-semibold text-white">{product.name}</h3>
        <p className="line-clamp-2 text-sm text-white/60">{product.description}</p>
        <span className="mt-2 font-bold text-amber-500">
          {product.priceEur.toFixed(2)} €
        </span>
      </div>
    </Link>
  );
}
