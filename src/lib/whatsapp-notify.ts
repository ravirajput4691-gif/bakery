/**
 * ============================================================
 *  WHATSAPP ORDER NOTIFICATIONS
 * ============================================================
 * Sends a WhatsApp message to the business owner's number
 * whenever someone submits the Contact, Order Enquiry, or
 * Custom Cake form.
 *
 * IMPORTANT — READ BEFORE USE:
 * There is no free, zero-setup way to send a WhatsApp message
 * from server code. WhatsApp requires going through the
 * official WhatsApp Business Platform (Meta's Cloud API) or a
 * Business Solution Provider (BSP) built on top of it — the
 * same infrastructure real businesses use for order
 * notifications. This file is wired up and ready to send the
 * moment you add real credentials below; until then it safely
 * no-ops (logs a note, does not break form submissions).
 *
 * RECOMMENDED PATH FOR AN INDIA-BASED SMALL BUSINESS:
 *   1. Sign up at https://www.aisensy.com (or Interakt, Gupshup,
 *      or Meta's Cloud API directly — see alternatives below).
 *   2. Verify your business and register the WhatsApp number
 *      that should receive notifications (9068643353).
 *      NOTE: once a number is registered with the WhatsApp
 *      Business API, it can't simultaneously stay logged into
 *      the regular WhatsApp consumer app the normal way — most
 *      businesses use a separate number for this, or check
 *      their provider's "coexistence" options if they want to
 *      keep using the number normally too.
 *   3. AiSensy will give you an API endpoint + API key.
 *   4. Add these to your .env.local / Vercel environment
 *      variables (see .env.example):
 *        WHATSAPP_API_URL=
 *        WHATSAPP_API_KEY=
 *        WHATSAPP_NOTIFY_NUMBER=919068643353
 *   5. Redeploy. Notifications start flowing automatically.
 *
 * There is a small per-message cost outside providers' free
 * trial tiers (these are "utility" notifications, not the free
 * customer-initiated "service" messages) — typically a fraction
 * of a rupee to a few rupees per message depending on provider.
 * Every BSP listed above publishes current rates on signup.
 *
 * ALTERNATIVE: send notifications by email instead (or as well)
 * — that path has no per-message cost and no business
 * verification step. Ask if you'd like that added too.
 */

interface WhatsAppNotifyResult {
  sent: boolean;
  reason?: string;
}

function isConfigured(): boolean {
  return Boolean(
    process.env.WHATSAPP_API_URL &&
      process.env.WHATSAPP_API_KEY &&
      process.env.WHATSAPP_NOTIFY_NUMBER
  );
}

/**
 * Sends a plain-text WhatsApp message to the configured business
 * number. Safe to call even when not yet configured — it will
 * simply skip sending and log a note instead of throwing, so a
 * missing WhatsApp setup never breaks a customer's form
 * submission.
 *
 * The request shape below matches AiSensy's send-message API.
 * If you use a different provider (Interakt, Gupshup, or Meta's
 * Cloud API directly), swap the fetch body for that provider's
 * documented format — the rest of this file (and every API
 * route that calls it) stays the same.
 */
export async function sendWhatsAppNotification(
  message: string
): Promise<WhatsAppNotifyResult> {
  if (!isConfigured()) {
    console.log(
      "[whatsapp-notify] Skipped — WHATSAPP_API_URL / WHATSAPP_API_KEY / WHATSAPP_NOTIFY_NUMBER not set yet."
    );
    return { sent: false, reason: "not_configured" };
  }

  try {
    const response = await fetch(process.env.WHATSAPP_API_URL as string, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.WHATSAPP_API_KEY}`,
      },
      body: JSON.stringify({
        to: process.env.WHATSAPP_NOTIFY_NUMBER,
        type: "text",
        text: { body: message },
      }),
    });

    if (!response.ok) {
      const errorText = await response.text().catch(() => "");
      console.error(
        `[whatsapp-notify] Provider returned ${response.status}: ${errorText.slice(0, 300)}`
      );
      return { sent: false, reason: `http_${response.status}` };
    }

    return { sent: true };
  } catch (error) {
    console.error(
      "[whatsapp-notify] Failed to send:",
      error instanceof Error ? error.message : "unknown error"
    );
    return { sent: false, reason: "network_error" };
  }
}

/** Formats a contact-form submission into a readable WhatsApp message. */
export function formatContactMessage(data: {
  name: string;
  email: string;
  mobile: string;
  subject: string;
  message: string;
}): string {
  return [
    "*New Contact Message — Joylicious*",
    `Name: ${data.name}`,
    `Mobile: ${data.mobile}`,
    `Email: ${data.email}`,
    `Subject: ${data.subject}`,
    `Message: ${data.message}`,
  ].join("\n");
}

/** Formats an order-enquiry submission into a readable WhatsApp message. */
export function formatOrderEnquiryMessage(data: {
  name: string;
  mobile: string;
  email: string;
  productDetails: string;
  quantity: string;
  preferredDate: string;
  fulfilment: string;
  specialInstructions?: string;
  cartSummary?: { name: string; variantLabel?: string; quantity: number; unitPrice: number }[];
}): string {
  const lines = [
    "*New Order Enquiry — Joylicious*",
    `Name: ${data.name}`,
    `Mobile: ${data.mobile}`,
    `Email: ${data.email}`,
    `Product(s): ${data.productDetails}`,
    `Quantity: ${data.quantity}`,
    `Preferred Date: ${data.preferredDate}`,
    `Delivery/Pickup: ${data.fulfilment}`,
  ];
  if (data.specialInstructions) {
    lines.push(`Instructions: ${data.specialInstructions}`);
  }
  if (data.cartSummary && data.cartSummary.length > 0) {
    lines.push("Cart:");
    for (const item of data.cartSummary) {
      lines.push(
        `  - ${item.name}${item.variantLabel ? ` (${item.variantLabel})` : ""} x${item.quantity} — ₹${item.unitPrice * item.quantity}`
      );
    }
  }
  return lines.join("\n");
}

/** Formats a custom-cake request into a readable WhatsApp message. */
export function formatCustomCakeMessage(data: {
  name: string;
  mobile: string;
  email: string;
  occasion: string;
  size: string;
  flavour: string;
  designPreference: string;
  messageOnCake?: string;
  preferredDate: string;
  additionalInstructions?: string;
}): string {
  const lines = [
    "*New Custom Cake Request — Joylicious*",
    `Name: ${data.name}`,
    `Mobile: ${data.mobile}`,
    `Email: ${data.email}`,
    `Occasion: ${data.occasion}`,
    `Size: ${data.size}`,
    `Flavour: ${data.flavour}`,
    `Design: ${data.designPreference}`,
  ];
  if (data.messageOnCake) {
    lines.push(`Message on Cake: ${data.messageOnCake}`);
  }
  lines.push(`Preferred Date: ${data.preferredDate}`);
  if (data.additionalInstructions) {
    lines.push(`Additional Instructions: ${data.additionalInstructions}`);
  }
  return lines.join("\n");
}
