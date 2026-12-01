interface PrintfulOrderItem {
  sync_variant_id: number;
  quantity: number;
}

interface PrintfulRecipient {
  name: string;
  address1: string;
  address2?: string;
  city: string;
  state_code?: string;
  country_code: string;
  zip: string;
  email?: string;
}

export async function createPrintfulOrder(params: {
  externalId: string;
  recipient: PrintfulRecipient;
  items: PrintfulOrderItem[];
}) {
  const apiKey = process.env.PRINTFUL_API_KEY;
  const storeId = process.env.PRINTFUL_STORE_ID;
  if (!apiKey || !storeId) {
    throw new Error("Faltan PRINTFUL_API_KEY o PRINTFUL_STORE_ID");
  }

  const res = await fetch("https://api.printful.com/orders", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "X-PF-Store-Id": storeId,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      external_id: params.externalId,
      recipient: params.recipient,
      items: params.items,
    }),
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`Printful respondió ${res.status}: ${body}`);
  }

  return res.json();
}
