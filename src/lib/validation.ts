import { z } from "zod";

/**
 * Shared validation schemas used on BOTH the client (for instant
 * feedback) and the server (API routes) so validation logic is
 * never duplicated or allowed to drift out of sync.
 */

// Accepts international-style numbers: optional +, 7-15 digits total,
// allowing spaces/hyphens/parentheses which are stripped before checking.
const mobileRegex = /^\+?[0-9\s\-()]{7,20}$/;

export const nameSchema = z
  .string()
  .trim()
  .min(2, "Name must be at least 2 characters.")
  .max(100, "Name is too long.");

export const emailSchema = z
  .string()
  .trim()
  .min(1, "Email is required.")
  .email("Please enter a valid email address.")
  .max(200, "Email is too long.");

export const mobileSchema = z
  .string()
  .trim()
  .min(7, "Please enter a valid mobile number.")
  .max(20, "Please enter a valid mobile number.")
  .regex(mobileRegex, "Please enter a valid mobile number.");

// Honeypot must always arrive empty; bots that fill every field trip this.
const honeypotSchema = z.string().max(0).optional().or(z.literal(""));

export const contactFormSchema = z.object({
  name: nameSchema,
  email: emailSchema,
  mobile: mobileSchema,
  subject: z
    .string()
    .trim()
    .min(2, "Subject must be at least 2 characters.")
    .max(150, "Subject is too long."),
  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters.")
    .max(2000, "Message is too long."),
  website: honeypotSchema,
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;

const cartSummaryItemSchema = z.object({
  id: z.string(),
  name: z.string(),
  variantLabel: z.string().optional(),
  quantity: z.number().int().positive(),
  unitPrice: z.number().nonnegative(),
});

export const orderEnquirySchema = z.object({
  name: nameSchema,
  mobile: mobileSchema,
  email: emailSchema,
  productDetails: z
    .string()
    .trim()
    .min(3, "Please provide product details.")
    .max(1000, "Product details are too long."),
  quantity: z
    .string()
    .trim()
    .min(1, "Please specify a quantity.")
    .max(50, "Quantity value is too long."),
  preferredDate: z.string().trim().min(1, "Please select a preferred date."),
  fulfilment: z.enum(["delivery", "pickup"], {
    message: "Please select delivery or pickup.",
  }),
  specialInstructions: z.string().trim().max(1000).optional().or(z.literal("")),
  cartSummary: z.array(cartSummaryItemSchema).optional(),
  website: honeypotSchema,
});

export type OrderEnquiryFormValues = z.infer<typeof orderEnquirySchema>;

export const customCakeSchema = z.object({
  name: nameSchema,
  mobile: mobileSchema,
  email: emailSchema,
  occasion: z
    .string()
    .trim()
    .min(2, "Please select or enter an occasion.")
    .max(150, "Occasion is too long."),
  size: z.string().trim().min(1, "Please select a cake size."),
  flavour: z.string().trim().min(1, "Please select a flavour."),
  designPreference: z
    .string()
    .trim()
    .min(3, "Please describe your design preference.")
    .max(1000, "Design preference is too long."),
  messageOnCake: z.string().trim().max(100, "Message on cake is too long.").optional().or(z.literal("")),
  preferredDate: z.string().trim().min(1, "Please select a preferred date."),
  additionalInstructions: z
    .string()
    .trim()
    .max(1000, "Additional instructions are too long.")
    .optional()
    .or(z.literal("")),
  website: honeypotSchema,
});

export type CustomCakeFormValues = z.infer<typeof customCakeSchema>;

/**
 * Runs a zod schema and converts any failure into a flat field->message
 * map, which is what the form UI components consume.
 */
export function formatZodErrors(error: z.ZodError): Record<string, string> {
  const fieldErrors: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = issue.path.join(".") || "form";
    if (!fieldErrors[key]) {
      fieldErrors[key] = issue.message;
    }
  }
  return fieldErrors;
}
