import { notFound } from "next/navigation";
import { getProductBySlug, products } from "@/lib/products";
import ProductMockup from "@/components/ProductMockup";
import AddToCartForm from "@/components/AddToCartForm";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  return (
    <div className="mx-auto grid max-w-5xl grid-cols-1 gap-10 px-4 py-16 md:grid-cols-2">
      <ProductMockup
        name={product.name}
        from={product.accentFrom}
        to={product.accentTo}
        className="aspect-square text-2xl"
      />
      <div>
        <h1 className="text-3xl font-black">{product.name}</h1>
        <p className="mt-3 text-white/70">{product.description}</p>
        <p className="mt-4 text-2xl font-bold text-amber-500">
          {product.priceEur.toFixed(2)} €
        </p>
        <div className="mt-8">
          <AddToCartForm product={product} />
        </div>
      </div>
    </div>
  );
}
