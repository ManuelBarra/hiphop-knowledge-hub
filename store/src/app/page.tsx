import Link from "next/link";
import { products } from "@/lib/products";
import ProductCard from "@/components/ProductCard";

export default function Home() {
  const featured = products.slice(0, 3);

  return (
    <div>
      <section className="border-b border-white/10 px-4 py-24 text-center">
        <h1 className="mx-auto max-w-2xl text-4xl font-black uppercase tracking-tight sm:text-6xl">
          Streetwear con raíces en el <span className="text-amber-500">hip-hop</span>
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-white/60">
          Diseños propios, producción bajo demanda y envío directo a tu puerta.
        </p>
        <Link
          href="/productos"
          className="mt-8 inline-block rounded-full bg-amber-500 px-8 py-3 font-bold text-black transition hover:bg-amber-400"
        >
          Ver colección
        </Link>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="mb-6 text-2xl font-bold">Destacados</h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
