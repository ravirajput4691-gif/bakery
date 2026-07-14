import { InputHTMLAttributes, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/utils";
import { FieldError } from "./Feedback";

const fieldBaseStyles =
  "w-full rounded-xl border bg-warm-white px-4 py-2.5 text-choc-900 placeholder:text-choc-500/60 transition-colors focus:outline-none";

function fieldBorderStyles(hasError?: boolean) {
  return hasError
    ? "border-red-400 focus:border-red-500"
    : "border-beige-dark focus:border-choc-600";
}

interface FieldWrapperProps {
  label: string;
  htmlFor: string;
  required?: boolean;
  error?: string;
  hint?: string;
  children: React.ReactNode;
}

export function FieldWrapper({
  label,
  htmlFor,
  required,
  error,
  hint,
  children,
}: FieldWrapperProps) {
  return (
    <div>
      <label htmlFor={htmlFor} className="block text-sm font-semibold text-choc-800 mb-1.5">
        {label}
        {required && (
          <span className="text-pink-700 ml-0.5" aria-hidden="true">
            *
          </span>
        )}
        {required && <span className="sr-only"> (required)</span>}
      </label>
      {children}
      {hint && !error && <p className="mt-1.5 text-xs text-choc-600">{hint}</p>}
      <FieldError message={error} />
    </div>
  );
}

interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  hint?: string;
}

export function TextField({ label, error, hint, id, required, className, ...props }: TextFieldProps) {
  const fieldId = id || props.name || label.toLowerCase().replace(/\s+/g, "-");
  return (
    <FieldWrapper label={label} htmlFor={fieldId} required={required} error={error} hint={hint}>
      <input
        id={fieldId}
        required={required}
        aria-invalid={!!error}
        aria-describedby={error ? `${fieldId}-error` : undefined}
        className={cn(fieldBaseStyles, fieldBorderStyles(!!error), className)}
        {...props}
      />
    </FieldWrapper>
  );
}

interface TextAreaFieldProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
  hint?: string;
}

export function TextAreaField({
  label,
  error,
  hint,
  id,
  required,
  className,
  rows = 4,
  ...props
}: TextAreaFieldProps) {
  const fieldId = id || props.name || label.toLowerCase().replace(/\s+/g, "-");
  return (
    <FieldWrapper label={label} htmlFor={fieldId} required={required} error={error} hint={hint}>
      <textarea
        id={fieldId}
        required={required}
        rows={rows}
        aria-invalid={!!error}
        aria-describedby={error ? `${fieldId}-error` : undefined}
        className={cn(fieldBaseStyles, fieldBorderStyles(!!error), "resize-y", className)}
        {...props}
      />
    </FieldWrapper>
  );
}

interface SelectFieldProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  error?: string;
  hint?: string;
  options: { value: string; label: string }[];
  placeholder?: string;
}

export function SelectField({
  label,
  error,
  hint,
  id,
  required,
  className,
  options,
  placeholder,
  ...props
}: SelectFieldProps) {
  const fieldId = id || props.name || label.toLowerCase().replace(/\s+/g, "-");
  return (
    <FieldWrapper label={label} htmlFor={fieldId} required={required} error={error} hint={hint}>
      <select
        id={fieldId}
        required={required}
        aria-invalid={!!error}
        aria-describedby={error ? `${fieldId}-error` : undefined}
        className={cn(fieldBaseStyles, fieldBorderStyles(!!error), "cursor-pointer", className)}
        {...props}
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </FieldWrapper>
  );
}

interface RadioOption {
  value: string;
  label: string;
}

export function RadioGroupField({
  label,
  name,
  options,
  value,
  onChange,
  error,
  required,
}: {
  label: string;
  name: string;
  options: RadioOption[];
  value: string;
  onChange: (value: string) => void;
  error?: string;
  required?: boolean;
}) {
  return (
    <fieldset>
      <legend className="block text-sm font-semibold text-choc-800 mb-1.5">
        {label}
        {required && (
          <span className="text-pink-700 ml-0.5" aria-hidden="true">
            *
          </span>
        )}
      </legend>
      <div className="flex flex-wrap gap-3" role="radiogroup" aria-label={label}>
        {options.map((opt) => {
          const isChecked = value === opt.value;
          return (
            <label
              key={opt.value}
              className={cn(
                "cursor-pointer rounded-xl border-2 px-4 py-2.5 text-sm font-medium transition-colors",
                isChecked
                  ? "border-choc-800 bg-choc-800 text-warm-white"
                  : "border-beige-dark bg-warm-white text-choc-800 hover:border-choc-500"
              )}
            >
              <input
                type="radio"
                name={name}
                value={opt.value}
                checked={isChecked}
                onChange={() => onChange(opt.value)}
                className="sr-only"
              />
              {opt.label}
            </label>
          );
        })}
      </div>
      <FieldError message={error} />
    </fieldset>
  );
}
