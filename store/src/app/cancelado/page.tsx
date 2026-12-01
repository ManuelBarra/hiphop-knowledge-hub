import Link from "next/link";

export default function CancelledPage() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="text-3xl font-black">Pago cancelado</h1>
      <p className="mt-4 text-white/70">
        No se ha realizado ningún cargo. Tu carrito sigue intacto.
      </p>
      <Link
        href="/carrito"
        className="mt-8 inline-block rounded-full bg-amber-500 px-6 py-3 font-bold text-black"
      >
        Volver al carrito
      </Link>
    </div>
  );
}
