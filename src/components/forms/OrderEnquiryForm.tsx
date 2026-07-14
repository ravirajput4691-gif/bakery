"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { Send, Trash2 } from "lucide-react";
import { orderEnquirySchema, OrderEnquiryFormValues } from "@/lib/validation";
import { useFormSubmit } from "@/lib/use-form-submit";
import { useCart } from "@/lib/cart-context";
import { formatPrice, getTodayDateString } from "@/lib/utils";
import { TextField, TextAreaField, RadioGroupField } from "@/components/ui/FormFields";
import { Button } from "@/components/ui/Button";
import { SuccessMessage, ErrorMessage } from "@/components/ui/Feedback";

function buildInitialValues(productPrefill: string): OrderEnquiryFormValues {
  return {
    name: "",
    mobile: "",
    email: "",
    productDetails: productPrefill,
    quantity: "1",
    preferredDate: "",
    fulfilment: "pickup",
    specialInstructions: "",
    website: "",
  };
}

/**
 * Outer wrapper: reads the `?product=` query param and remounts the inner
 * form (via `key`) whenever it changes, so the form's initial values stay
 * in sync with the URL without syncing state inside an effect.
 */
export function OrderEnquiryForm() {
  const searchParams = useSearchParams();
  const productPrefill = searchParams.get("product") || "";
  return <OrderEnquiryFormInner key={productPrefill} productPrefill={productPrefill} />;
}

function OrderEnquiryFormInner({ productPrefill }: { productPrefill: string }) {
  const { items, subtotal, clearCart } = useCart();

  const [values, setValues] = useState<OrderEnquiryFormValues>(() =>
    buildInitialValues(productPrefill)
  );
  const [includeCart, setIncludeCart] = useState(items.length > 0);

  const { isSubmitting, isSuccess, isError, fieldErrors, serverMessage, submit, reset } =
    useFormSubmit({
      schema: orderEnquirySchema,
      endpoint: "/api/order-enquiry",
      onSuccess: () => {
        if (includeCart) clearCart();
      },
    });

  function handleChange<K extends keyof OrderEnquiryFormValues>(
    key: K,
    value: OrderEnquiryFormValues[K]
  ) {
    setValues((prev) => ({ ...prev, [key]: value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const payload: OrderEnquiryFormValues = {
      ...values,
      cartSummary:
        includeCart && items.length > 0
          ? items.map((item) => ({
              id: item.id,
              name: item.name,
              variantLabel: item.variantLabel,
              quantity: item.quantity,
              unitPrice: item.unitPrice,
            }))
          : undefined,
    };
    submit(payload);
  }

  if (isSuccess) {
    return (
      <div className="space-y-4">
        <SuccessMessage
          title="Enquiry submitted!"
          description={serverMessage || "We've received your order enquiry and will be in touch soon."}
        />
        <Button variant="outline" onClick={() => { reset(); setValues(buildInitialValues("")); }}>
          Submit another enquiry
        </Button>
      </div>
    );
  }

  return (
    <div className="grid lg:grid-cols-3 gap-10">
      <form
        onSubmit={handleSubmit}
        noValidate
        className="lg:col-span-2 space-y-5"
        aria-label="Order enquiry form"
      >
        <div className="hidden" aria-hidden="true">
          <label htmlFor="website">Leave this field empty</label>
          <input
            type="text"
            id="website"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={values.website}
            onChange={(e) => handleChange("website", e.target.value)}
          />
        </div>

        <div className="grid sm:grid-cols-2 gap-5">
          <TextField
            label="Name"
            name="name"
            required
            value={values.name}
            onChange={(e) => handleChange("name", e.target.value)}
            error={fieldErrors.name}
            autoComplete="name"
          />
          <TextField
            label="Mobile Number"
            name="mobile"
            type="tel"
            required
            value={values.mobile}
            onChange={(e) => handleChange("mobile", e.target.value)}
            error={fieldErrors.mobile}
            autoComplete="tel"
          />
        </div>

        <TextField
          label="Email"
          name="email"
          type="email"
          required
          value={values.email}
          onChange={(e) => handleChange("email", e.target.value)}
          error={fieldErrors.email}
          autoComplete="email"
        />

        <TextAreaField
          label="Product Details"
          name="productDetails"
          required
          rows={3}
          placeholder="Which product(s) are you enquiring about?"
          value={values.productDetails}
          onChange={(e) => handleChange("productDetails", e.target.value)}
          error={fieldErrors.productDetails}
        />

        <div className="grid sm:grid-cols-2 gap-5">
          <TextField
            label="Quantity"
            name="quantity"
            required
            value={values.quantity}
            onChange={(e) => handleChange("quantity", e.target.value)}
            error={fieldErrors.quantity}
          />
          <TextField
            label="Preferred Date"
            name="preferredDate"
            type="date"
            required
            min={getTodayDateString()}
            value={values.preferredDate}
            onChange={(e) => handleChange("preferredDate", e.target.value)}
            error={fieldErrors.preferredDate}
          />
        </div>

        <RadioGroupField
          label="Delivery or Pickup"
          name="fulfilment"
          required
          value={values.fulfilment}
          onChange={(value) => handleChange("fulfilment", value as "delivery" | "pickup")}
          options={[
            { value: "pickup", label: "Pickup" },
            { value: "delivery", label: "Delivery" },
          ]}
          error={fieldErrors.fulfilment}
        />

        <TextAreaField
          label="Special Instructions"
          name="specialInstructions"
          rows={3}
          placeholder="Optional — anything else we should know?"
          value={values.specialInstructions}
          onChange={(e) => handleChange("specialInstructions", e.target.value)}
          error={fieldErrors.specialInstructions}
        />

        {isError && serverMessage && !Object.keys(fieldErrors).length && (
          <ErrorMessage title="Couldn't submit your enquiry" description={serverMessage} />
        )}

        <Button type="submit" size="lg" isLoading={isSubmitting} className="w-full sm:w-auto">
          {!isSubmitting && <Send className="w-4 h-4" aria-hidden="true" />}
          {isSubmitting ? "Submitting…" : "Submit Enquiry"}
        </Button>
      </form>

      <div className="lg:col-span-1">
        <div className="rounded-3xl border border-beige-dark/70 bg-warm-white p-6 sticky top-24">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-xl text-choc-900">Cart Summary</h2>
            {items.length > 0 && (
              <label className="flex items-center gap-2 text-xs text-choc-600 cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeCart}
                  onChange={(e) => setIncludeCart(e.target.checked)}
                  className="rounded border-beige-dark"
                />
                Include
              </label>
            )}
          </div>

          {items.length === 0 ? (
            <p className="text-sm text-choc-500">
              Your cart is empty. You can still submit a general enquiry above.
            </p>
          ) : (
            <>
              <ul className="space-y-3 mb-4">
                {items.map((item) => (
                  <li key={item.id} className="flex justify-between text-sm gap-2">
                    <span className="text-choc-700 line-clamp-1">
                      {item.name}
                      {item.variantLabel ? ` (${item.variantLabel})` : ""} &times;{" "}
                      {item.quantity}
                    </span>
                    <span className="text-choc-900 font-medium shrink-0">
                      {formatPrice(item.unitPrice * item.quantity)}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="flex justify-between font-semibold text-choc-900 pt-3 border-t border-beige-dark">
                <span>Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <button
                type="button"
                onClick={clearCart}
                className="mt-4 flex items-center gap-1.5 text-xs text-choc-500 hover:text-red-600 transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                Clear cart
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
