import { NextRequest, NextResponse } from "next/server";
import { getStripe } from "@/lib/stripe";
import { products } from "@/lib/products";
import { CartLine } from "@/lib/types";

function clampQuantity(quantity: number) {
  return Math.max(1, Math.min(20, Math.floor(quantity) || 1));
}

export async function POST(req: NextRequest) {
  try {
    const { lines } = (await req.json()) as { lines: CartLine[] };
    if (!Array.isArray(lines) || lines.length === 0) {
      return NextResponse.json({ error: "El carrito está vacío" }, { status: 400 });
    }

    // Los precios se recalculan aquí desde el catálogo del servidor: nunca nos
    // fiamos del precio que manda el cliente (podría venir manipulado).
    const line_items = lines.map((line) => {
      const product = products.find((p) => p.id === line.productId);
      const variant = product?.variants.find((v) => v.id === line.variantId);
      if (!product || !variant) {
        throw new Error(`Producto o variante no válida: ${line.variantId}`);
      }
      return {
        quantity: clampQuantity(line.quantity),
        price_data: {
          currency: "eur",
          unit_amount: Math.round(product.priceEur * 100),
          product_data: {
            name: `${product.name} (${variant.size})`,
          },
        },
      };
    });

    const orderPayload = lines.map((line) => ({
      variantId: line.variantId,
      quantity: clampQuantity(line.quantity),
    }));

    const stripe = getStripe();
    const origin =
      req.headers.get("origin") ??
      process.env.NEXT_PUBLIC_SITE_URL ??
      "http://localhost:3000";

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items,
      success_url: `${origin}/exito?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/cancelado`,
      shipping_address_collection: {
        allowed_countries: ["ES", "PT", "FR", "IT", "DE"],
      },
      metadata: {
        // El webhook usa esto para crear el pedido de fulfillment en Printful.
        order: JSON.stringify(orderPayload).slice(0, 490),
      },
    });

    return NextResponse.json({ url: session.url });
  } catch (e) {
    return NextResponse.json(
      { error: e instanceof Error ? e.message : "Error al crear la sesión de pago" },
      { status: 500 }
    );
  }
}
