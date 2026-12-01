"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Product } from "@/lib/types";
import { useCartStore } from "@/lib/cart-store";

export default function AddToCartForm({ product }: { product: Product }) {
  const [variantId, setVariantId] = useState(product.variants[0]?.id ?? "");
  const [added, setAdded] = useState(false);
  const addLine = useCartStore((s) => s.addLine);
  const router = useRouter();

  const variant = product.variants.find((v) => v.id === variantId);

  function handleAdd() {
    if (!variant) return;
    addLine({
      productId: product.id,
      variantId: variant.id,
      name: product.name,
      size: variant.size,
      priceEur: product.priceEur,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }

  return (
    <div className="flex flex-col gap-4">
      <div>
        <label id="talla-label" className="mb-2 block text-sm font-medium text-white/70">
          Talla
        </label>
        <div role="group" aria-labelledby="talla-label" className="flex flex-wrap gap-2">
          {product.variants.map((v) => (
            <button
              key={v.id}
              onClick={() => setVariantId(v.id)}
              aria-pressed={v.id === variantId}
              className={`rounded-lg border px-4 py-2 text-sm font-medium transition ${
                v.id === variantId
                  ? "border-amber-500 bg-amber-500 text-black"
                  : "border-white/20 text-white/80 hover:border-white/40"
              }`}
            >
              {v.size}
            </button>
          ))}
        </div>
      </div>

      <div className="flex gap-3">
        <button
          onClick={handleAdd}
          className="flex-1 rounded-full bg-amber-500 px-6 py-3 font-bold text-black transition hover:bg-amber-400"
        >
          <span aria-live="polite">{added ? "Añadido ✓" : "Añadir al carrito"}</span>
        </button>
        <button
          onClick={() => {
            handleAdd();
            router.push("/carrito");
          }}
          className="flex-1 rounded-full border border-white/20 px-6 py-3 font-bold text-white transition hover:border-white/40"
        >
          Comprar ahora
        </button>
      </div>
    </div>
  );
}
