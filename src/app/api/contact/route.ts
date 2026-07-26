import { NextRequest, NextResponse } from "next/server";
import { contactFormSchema, formatZodErrors } from "@/lib/validation";
import { sanitizeObjectStrings } from "@/lib/sanitize";
import { checkRateLimit, getClientKey } from "@/lib/rate-limit";
import { submissionsStore } from "@/lib/submissions-store";
import { sendWhatsAppNotification, formatContactMessage } from "@/lib/whatsapp-notify";
import { ApiResponse } from "@/types";

export async function POST(request: NextRequest) {
  try {
    const clientKey = getClientKey(request, "contact");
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

    if (
      body &&
      typeof body === "object" &&
      "website" in body &&
      typeof (body as Record<string, unknown>).website === "string" &&
      (body as Record<string, unknown>).website !== ""
    ) {
      const response: ApiResponse = {
        success: true,
        message: "Your message has been received.",
      };
      return NextResponse.json(response, { status: 200 });
    }

    const result = contactFormSchema.safeParse(body);
    if (!result.success) {
      const response: ApiResponse = {
        success: false,
        message: "Please correct the highlighted fields and try again.",
        errors: formatZodErrors(result.error),
      };
      return NextResponse.json(response, { status: 400 });
    }

    const sanitized = sanitizeObjectStrings(result.data);
    const record = await submissionsStore.insert("contact", sanitized);

    const contactMessage = formatContactMessage(sanitized);
    console.log(`[submission:contact] ${record.id}\n${contactMessage}`);
    sendWhatsAppNotification(contactMessage).catch(() => {});

    const response: ApiResponse<{ id: string }> = {
      success: true,
      message: "Thanks for reaching out! We'll get back to you soon.",
      data: { id: record.id },
    };
    return NextResponse.json(response, { status: 201 });
  } catch (error) {
    console.error("contact route error:", error instanceof Error ? error.message : "unknown error");
    const response: ApiResponse = {
      success: false,
      message: "Something went wrong on our end. Please try again shortly.",
    };
    return NextResponse.json(response, { status: 500 });
  }
}
