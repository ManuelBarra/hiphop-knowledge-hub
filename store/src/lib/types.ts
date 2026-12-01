// Variant IDs map 1:1 to Printful "sync_variant" ids once el catálogo esté
// sincronizado en tu cuenta de Printful. Hasta entonces son placeholders.
export interface ProductVariant {
  id: string;
  size: string;
  printfulSyncVariantId?: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  description: string;
  priceEur: number;
  accentFrom: string;
  accentTo: string;
  variants: ProductVariant[];
}

export interface CartLine {
  productId: string;
  variantId: string;
  name: string;
  size: string;
  priceEur: number;
  quantity: number;
}
