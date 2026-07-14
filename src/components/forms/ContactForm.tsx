"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { contactFormSchema, ContactFormValues } from "@/lib/validation";
import { useFormSubmit } from "@/lib/use-form-submit";
import { TextField, TextAreaField } from "@/components/ui/FormFields";
import { Button } from "@/components/ui/Button";
import { SuccessMessage, ErrorMessage } from "@/components/ui/Feedback";

const initialValues: ContactFormValues = {
  name: "",
  email: "",
  mobile: "",
  subject: "",
  message: "",
  website: "",
};

export function ContactForm() {
  const [values, setValues] = useState<ContactFormValues>(initialValues);
  const { isSubmitting, isSuccess, isError, fieldErrors, serverMessage, submit, reset } =
    useFormSubmit({
      schema: contactFormSchema,
      endpoint: "/api/contact",
      onSuccess: () => setValues(initialValues),
    });

  function handleChange<K extends keyof ContactFormValues>(key: K, value: string) {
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
          title="Message sent!"
          description={serverMessage || "Thanks for reaching out. We'll get back to you soon."}
        />
        <Button variant="outline" onClick={reset}>
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5" aria-label="Contact form">
      {/* Honeypot field — hidden from real users, catches simple bots */}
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

      <TextField
        label="Subject"
        name="subject"
        required
        value={values.subject}
        onChange={(e) => handleChange("subject", e.target.value)}
        error={fieldErrors.subject}
      />

      <TextAreaField
        label="Message"
        name="message"
        required
        rows={5}
        value={values.message}
        onChange={(e) => handleChange("message", e.target.value)}
        error={fieldErrors.message}
      />

      {isError && serverMessage && !Object.keys(fieldErrors).length && (
        <ErrorMessage title="Couldn't send your message" description={serverMessage} />
      )}

      <Button type="submit" size="lg" isLoading={isSubmitting} className="w-full sm:w-auto">
        {!isSubmitting && <Send className="w-4 h-4" aria-hidden="true" />}
        {isSubmitting ? "Sending…" : "Send Message"}
      </Button>
    </form>
  );
}
