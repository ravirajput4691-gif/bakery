"use client";

import { useState, useCallback } from "react";
import { ZodSchema } from "zod";
import { formatZodErrors } from "@/lib/validation";
import { ApiResponse } from "@/types";

type SubmitStatus = "idle" | "submitting" | "success" | "error";

interface UseFormSubmitOptions<T> {
  schema: ZodSchema<T>;
  endpoint: string;
  onSuccess?: () => void;
}

export function useFormSubmit<T extends Record<string, unknown>>({
  schema,
  endpoint,
  onSuccess,
}: UseFormSubmitOptions<T>) {
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [serverMessage, setServerMessage] = useState<string>("");

  const submit = useCallback(
    async (values: T) => {
      // Prevent repeated/duplicate submissions while one is already in flight.
      if (status === "submitting") return;

      setFieldErrors({});
      setServerMessage("");

      // Client-side validation first, for instant feedback.
      const clientResult = schema.safeParse(values);
      if (!clientResult.success) {
        setFieldErrors(formatZodErrors(clientResult.error));
        setStatus("error");
        return;
      }

      setStatus("submitting");

      try {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(clientResult.data),
        });

        let payload: ApiResponse | null = null;
        try {
          payload = await res.json();
        } catch {
          payload = null;
        }

        if (!res.ok || !payload || !payload.success) {
          setStatus("error");
          if (payload && "errors" in payload && payload.errors) {
            setFieldErrors(payload.errors);
          }
          setServerMessage(
            payload?.message || "Something went wrong. Please try again."
          );
          return;
        }

        setStatus("success");
        setServerMessage(payload.message);
        onSuccess?.();
      } catch {
        setStatus("error");
        setServerMessage(
          "Unable to reach the server. Please check your connection and try again."
        );
      }
    },
    [schema, endpoint, status, onSuccess]
  );

  const reset = useCallback(() => {
    setStatus("idle");
    setFieldErrors({});
    setServerMessage("");
  }, []);

  return {
    status,
    isSubmitting: status === "submitting",
    isSuccess: status === "success",
    isError: status === "error",
    fieldErrors,
    serverMessage,
    submit,
    reset,
  };
}
