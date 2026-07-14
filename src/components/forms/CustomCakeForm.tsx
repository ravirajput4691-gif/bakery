"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { customCakeSchema, CustomCakeFormValues } from "@/lib/validation";
import { useFormSubmit } from "@/lib/use-form-submit";
import { getTodayDateString } from "@/lib/utils";
import { TextField, TextAreaField, SelectField } from "@/components/ui/FormFields";
import { Button } from "@/components/ui/Button";
import { SuccessMessage, ErrorMessage } from "@/components/ui/Feedback";

const occasionOptions = [
  { value: "birthday", label: "Birthday" },
  { value: "anniversary", label: "Anniversary" },
  { value: "wedding", label: "Wedding" },
  { value: "baby-shower", label: "Baby Shower" },
  { value: "graduation", label: "Graduation" },
  { value: "other", label: "Other" },
];

const sizeOptions = [
  { value: "0.5kg", label: "0.5 kg" },
  { value: "1kg", label: "1 kg" },
  { value: "1.5kg", label: "1.5 kg" },
  { value: "2kg", label: "2 kg" },
  { value: "3kg-plus", label: "3 kg or more" },
];

const flavourOptions = [
  { value: "chocolate", label: "Chocolate" },
  { value: "vanilla", label: "Vanilla" },
  { value: "red-velvet", label: "Red Velvet" },
  { value: "butterscotch", label: "Butterscotch" },
  { value: "black-forest", label: "Black Forest" },
  { value: "other", label: "Other (mention in instructions)" },
];

const initialValues: CustomCakeFormValues = {
  name: "",
  mobile: "",
  email: "",
  occasion: "",
  size: "",
  flavour: "",
  designPreference: "",
  messageOnCake: "",
  preferredDate: "",
  additionalInstructions: "",
  website: "",
};

export function CustomCakeForm() {
  const [values, setValues] = useState<CustomCakeFormValues>(initialValues);
  const { isSubmitting, isSuccess, isError, fieldErrors, serverMessage, submit, reset } =
    useFormSubmit({
      schema: customCakeSchema,
      endpoint: "/api/custom-cake",
      onSuccess: () => setValues(initialValues),
    });

  function handleChange<K extends keyof CustomCakeFormValues>(key: K, value: string) {
    setValues((prev) => ({ ...prev, [key]: value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    submit(values);
  }

  if (isSuccess) {
    return (
      <div className="space-y-4">
        <SuccessMessage
          title="Custom cake request received!"
          description={
            serverMessage || "We've received your request and will reach out to confirm details."
          }
        />
        <Button variant="outline" onClick={reset}>
          Submit another request
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-5"
      aria-label="Custom cake order form"
    >
      <div className="hidden" aria-hidden="true">
        <label htmlFor="cc-website">Leave this field empty</label>
        <input
          type="text"
          id="cc-website"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(e) => handleChange("website", e.target.value)}
        />
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <TextField
          label="Your Name"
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

      <div className="grid sm:grid-cols-3 gap-5">
        <SelectField
          label="Occasion"
          name="occasion"
          required
          placeholder="Select occasion"
          options={occasionOptions}
          value={values.occasion}
          onChange={(e) => handleChange("occasion", e.target.value)}
          error={fieldErrors.occasion}
        />
        <SelectField
          label="Cake Size"
          name="size"
          required
          placeholder="Select size"
          options={sizeOptions}
          value={values.size}
          onChange={(e) => handleChange("size", e.target.value)}
          error={fieldErrors.size}
        />
        <SelectField
          label="Flavour"
          name="flavour"
          required
          placeholder="Select flavour"
          options={flavourOptions}
          value={values.flavour}
          onChange={(e) => handleChange("flavour", e.target.value)}
          error={fieldErrors.flavour}
        />
      </div>

      <TextAreaField
        label="Design Preference"
        name="designPreference"
        required
        rows={3}
        placeholder="Describe the design, theme, or colours you have in mind"
        value={values.designPreference}
        onChange={(e) => handleChange("designPreference", e.target.value)}
        error={fieldErrors.designPreference}
      />

      <div className="grid sm:grid-cols-2 gap-5">
        <TextField
          label="Message on Cake"
          name="messageOnCake"
          placeholder="Optional — e.g. Happy Birthday Aanya"
          value={values.messageOnCake}
          onChange={(e) => handleChange("messageOnCake", e.target.value)}
          error={fieldErrors.messageOnCake}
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

      <TextAreaField
        label="Additional Instructions"
        name="additionalInstructions"
        rows={3}
        placeholder="Optional — anything else we should know?"
        value={values.additionalInstructions}
        onChange={(e) => handleChange("additionalInstructions", e.target.value)}
        error={fieldErrors.additionalInstructions}
      />

      {isError && serverMessage && !Object.keys(fieldErrors).length && (
        <ErrorMessage title="Couldn't submit your request" description={serverMessage} />
      )}

      <Button type="submit" size="lg" isLoading={isSubmitting} className="w-full sm:w-auto">
        {!isSubmitting && <Send className="w-4 h-4" aria-hidden="true" />}
        {isSubmitting ? "Submitting…" : "Submit Custom Cake Request"}
      </Button>
    </form>
  );
}
