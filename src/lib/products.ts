import { Product } from "./types";

const SIZES = ["S", "M", "L", "XL", "XXL"];

function sizeVariants(prefix: string): Product["variants"] {
  return SIZES.map((size) => ({ id: `${prefix}-${size}`, size }));
}

export const products: Product[] = [
  {
    id: "boom-bap-tee",
    slug: "camiseta-boom-bap",
    name: "Camiseta Boom Bap",
    description:
      "Algodón pesado 240gsm, estampado old school inspirado en la escena de finales de los 90.",
    priceEur: 27.9,
    accentFrom: "#f59e0b",
    accentTo: "#111827",
    variants: sizeVariants("boom-bap-tee"),
  },
  {
    id: "block-party-hoodie",
    slug: "sudadera-block-party",
    name: "Sudadera Block Party",
    description:
      "Sudadera oversize con capucha, bordado frontal y print a la espalda. Ideal para el escenario o la calle.",
    priceEur: 54.9,
    accentFrom: "#dc2626",
    accentTo: "#1f2937",
    variants: sizeVariants("block-party-hoodie"),
  },
  {
    id: "underground-cap",
    slug: "gorra-underground",
    name: "Gorra Underground",
    description: "Snapback estructurada con logo bordado en 3D.",
    priceEur: 22.9,
    accentFrom: "#0ea5e9",
    accentTo: "#111827",
    variants: [{ id: "underground-cap-unica", size: "Talla única" }],
  },
  {
    id: "og-tracksuit",
    slug: "chandal-og",
    name: "Chándal OG",
    description:
      "Conjunto chaqueta + pantalón en tejido técnico, rayas laterales, corte relajado.",
    priceEur: 79.9,
    accentFrom: "#16a34a",
    accentTo: "#1f2937",
    variants: sizeVariants("og-tracksuit"),
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getVariant(productId: string, variantId: string) {
  const product = products.find((p) => p.id === productId);
  return product?.variants.find((v) => v.id === variantId);
}
