"use client";

import { useState } from "react";
import Link from "next/link";
import { useCartStore } from "@/lib/cart-store";

export default function CartPage() {
  const lines = useCartStore((s) => s.lines);
  const setQuantity = useCartStore((s) => s.setQuantity);
  const removeLine = useCartStore((s) => s.removeLine);
  const total = useCartStore((s) => s.total());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleCheckout() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lines }),
      });
      const data = await res.json();
      if (!res.ok || !data.url) {
        throw new Error(data.error ?? "No se pudo iniciar el pago");
      }
      window.location.href = data.url;
    } catch (e) {
      setError(e instanceof Error ? e.message : "Error inesperado");
      setLoading(false);
    }
  }

  if (lines.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center">
        <h1 className="text-2xl font-bold">Tu carrito está vacío</h1>
        <Link
          href="/productos"
          className="mt-6 inline-block rounded-full bg-amber-500 px-6 py-3 font-bold text-black"
        >
          Ir a la tienda
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="mb-8 text-3xl font-black">Carrito</h1>
      <div className="flex flex-col gap-4">
        {lines.map((line) => (
          <div
            key={line.variantId}
            className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 p-4"
          >
            <div>
              <p className="font-semibold">{line.name}</p>
              <p className="text-sm text-white/60">Talla: {line.size}</p>
            </div>
            <div className="flex items-center gap-3">
              <input
                type="number"
                min={1}
                value={line.quantity}
                onChange={(e) =>
                  setQuantity(line.variantId, Number(e.target.value))
                }
                aria-label={`Cantidad de ${line.name}, talla ${line.size}`}
                className="w-16 rounded-lg border border-white/20 bg-black px-2 py-1 text-center"
              />
              <span className="w-20 text-right font-medium">
                {(line.priceEur * line.quantity).toFixed(2)} €
              </span>
              <button
                onClick={() => removeLine(line.variantId)}
                className="text-white/40 hover:text-red-400"
                aria-label={`Eliminar ${line.name}, talla ${line.size} del carrito`}
              >
                ✕
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-6">
        <span className="text-lg font-bold">Total</span>
        <span aria-live="polite" className="text-2xl font-black text-amber-500">
          {total.toFixed(2)} €
        </span>
      </div>

      {error && (
        <p role="alert" className="mt-4 text-sm text-red-400">
          {error}
        </p>
      )}

      <button
        onClick={handleCheckout}
        disabled={loading}
        className="mt-6 w-full rounded-full bg-amber-500 px-6 py-4 font-bold text-black transition hover:bg-amber-400 disabled:opacity-50"
      >
        {loading ? "Redirigiendo a pago..." : "Pagar con Stripe"}
      </button>
    </div>
  );
}
