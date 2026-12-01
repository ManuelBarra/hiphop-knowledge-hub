"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useCartStore } from "@/lib/cart-store";

export default function SuccessPage() {
  const clear = useCartStore((s) => s.clear);

  useEffect(() => {
    clear();
  }, [clear]);

  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="text-3xl font-black">¡Pedido confirmado! 🎉</h1>
      <p className="mt-4 text-white/70">
        Te hemos enviado la confirmación por email. Tu pedido pasa a producción y
        te llegará en los próximos días.
      </p>
      <Link
        href="/productos"
        className="mt-8 inline-block rounded-full bg-amber-500 px-6 py-3 font-bold text-black"
      >
        Seguir comprando
      </Link>
    </div>
  );
}
