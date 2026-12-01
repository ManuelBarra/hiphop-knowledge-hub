import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { getStripe } from "@/lib/stripe";
import { products, getVariant } from "@/lib/products";
import { createPrintfulOrder } from "@/lib/printful";

export async function POST(req: NextRequest) {
  const stripe = getStripe();
  const signature = req.headers.get("stripe-signature");
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!signature || !webhookSecret) {
    return NextResponse.json({ error: "Webhook no configurado" }, { status: 400 });
  }

  const rawBody = await req.text();
  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(rawBody, signature, webhookSecret);
  } catch (err) {
    return NextResponse.json(
      { error: `Firma inválida: ${err instanceof Error ? err.message : "error"}` },
      { status: 400 }
    );
  }

  if (event.type === "checkout.session.completed") {
    await handleOrder(event.data.object as Stripe.Checkout.Session);
  }

  return NextResponse.json({ received: true });
}

async function handleOrder(session: Stripe.Checkout.Session) {
  const orderRaw = session.metadata?.order;
  if (!orderRaw) return;

  const orderLines = JSON.parse(orderRaw) as {
    variantId: string;
    quantity: number;
  }[];

  const shippingDetails = session.collected_information?.shipping_details;
  if (!shippingDetails) {
    console.error(`Sesión ${session.id} sin dirección de envío recogida`);
    return;
  }

  const printfulItems: { sync_variant_id: number; quantity: number }[] = [];
  const unmapped: string[] = [];

  for (const line of orderLines) {
    const product = products.find((p) =>
      p.variants.some((v) => v.id === line.variantId)
    );
    const variant = product && getVariant(product.id, line.variantId);
    if (variant?.printfulSyncVariantId) {
      printfulItems.push({
        sync_variant_id: variant.printfulSyncVariantId,
        quantity: line.quantity,
      });
    } else {
      unmapped.push(line.variantId);
    }
  }

  if (unmapped.length > 0) {
    // El catálogo aún no está sincronizado con Printful (ver README):
    // estas líneas requieren crear el pedido a mano hasta mapear el
    // printfulSyncVariantId real de cada variante.
    console.warn(
      `Pedido ${session.id}: variantes sin sync_variant_id de Printful, fulfillment manual necesario:`,
      unmapped
    );
  }

  if (printfulItems.length === 0) return;

  try {
    await createPrintfulOrder({
      externalId: session.id,
      recipient: {
        name: shippingDetails.name,
        address1: shippingDetails.address.line1 ?? "",
        address2: shippingDetails.address.line2 ?? undefined,
        city: shippingDetails.address.city ?? "",
        country_code: shippingDetails.address.country ?? "ES",
        zip: shippingDetails.address.postal_code ?? "",
        email: session.customer_details?.email ?? undefined,
      },
      items: printfulItems,
    });
  } catch (err) {
    console.error(`Error creando pedido en Printful para sesión ${session.id}:`, err);
  }
}
