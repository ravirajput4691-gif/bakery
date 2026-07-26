import { NextRequest, NextResponse } from "next/server";
import { orderEnquirySchema, formatZodErrors } from "@/lib/validation";
import { sanitizeObjectStrings } from "@/lib/sanitize";
import { checkRateLimit, getClientKey } from "@/lib/rate-limit";
import { submissionsStore } from "@/lib/submissions-store";
import { sendWhatsAppNotification, formatOrderEnquiryMessage } from "@/lib/whatsapp-notify";
import { ApiResponse } from "@/types";

export async function POST(request: NextRequest) {
  try {
    // Rate limiting — protects against spam / repeated submission abuse.
    const clientKey = getClientKey(request, "order-enquiry");
    const rateLimit = checkRateLimit(clientKey);
    if (!rateLimit.allowed) {
      const response: ApiResponse = {
        success: false,
        message: "Too many submissions. Please wait a moment before trying again.",
      };
      return NextResponse.json(response, {
        status: 429,
        headers: { "Retry-After": String(rateLimit.retryAfterSeconds ?? 60) },
      });
    }

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      const response: ApiResponse = {
        success: false,
        message: "Invalid request format.",
      };
      return NextResponse.json(response, { status: 400 });
    }

    // Honeypot check: if the hidden "website" field is filled, silently
    // report success to the bot without creating a real record.
    if (
      body &&
      typeof body === "object" &&
      "website" in body &&
      typeof (body as Record<string, unknown>).website === "string" &&
      (body as Record<string, unknown>).website !== ""
    ) {
      const response: ApiResponse = {
        success: true,
        message: "Your order enquiry has been received.",
      };
      return NextResponse.json(response, { status: 200 });
    }

    const result = orderEnquirySchema.safeParse(body);
    if (!result.success) {
      const response: ApiResponse = {
        success: false,
        message: "Please correct the highlighted fields and try again.",
        errors: formatZodErrors(result.error),
      };
      return NextResponse.json(response, { status: 400 });
    }

    const sanitized = sanitizeObjectStrings(result.data);

    const record = await submissionsStore.insert("order-enquiry", sanitized);

    const enquiryMessage = formatOrderEnquiryMessage(sanitized);
    console.log(`[submission:order-enquiry] ${record.id}\n${enquiryMessage}`);
    sendWhatsAppNotification(enquiryMessage).catch(() => {});

    const response: ApiResponse<{ id: string }> = {
      success: true,
      message: "Your order enquiry has been received. We'll get back to you soon.",
      data: { id: record.id },
    };
    return NextResponse.json(response, { status: 201 });
  } catch (error) {
    // Avoid logging sensitive customer information; log only minimal
    // diagnostic context for debugging.
    console.error("order-enquiry route error:", error instanceof Error ? error.message : "unknown error");
    const response: ApiResponse = {
      success: false,
      message: "Something went wrong on our end. Please try again shortly.",
    };
    return NextResponse.json(response, { status: 500 });
  }
}
