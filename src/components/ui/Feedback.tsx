import { AlertCircle, CheckCircle2, PackageSearch, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

export function LoadingSpinner({
  label = "Loading…",
  size = "md",
  className,
}: {
  label?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const sizeClass = size === "sm" ? "w-4 h-4" : size === "lg" ? "w-10 h-10" : "w-6 h-6";
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn("flex items-center justify-center gap-2 text-choc-600", className)}
    >
      <Loader2 className={cn(sizeClass, "animate-spin")} aria-hidden="true" />
      <span className="text-sm">{label}</span>
    </div>
  );
}

export function SuccessMessage({
  title,
  description,
  className,
}: {
  title: string;
  description?: string;
  className?: string;
}) {
  return (
    <div
      role="status"
      className={cn(
        "flex items-start gap-3 rounded-2xl border border-green-200 bg-green-50 p-4 text-green-900",
        className
      )}
    >
      <CheckCircle2 className="w-5 h-5 mt-0.5 shrink-0 text-green-600" aria-hidden="true" />
      <div>
        <p className="font-semibold">{title}</p>
        {description && <p className="text-sm mt-1 text-green-800">{description}</p>}
      </div>
    </div>
  );
}

export function ErrorMessage({
  title,
  description,
  className,
}: {
  title: string;
  description?: string;
  className?: string;
}) {
  return (
    <div
      role="alert"
      className={cn(
        "flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-red-900",
        className
      )}
    >
      <AlertCircle className="w-5 h-5 mt-0.5 shrink-0 text-red-600" aria-hidden="true" />
      <div>
        <p className="font-semibold">{title}</p>
        {description && <p className="text-sm mt-1 text-red-800">{description}</p>}
      </div>
    </div>
  );
}

export function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p role="alert" className="mt-1.5 flex items-center gap-1 text-sm text-red-700">
      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      <span>{message}</span>
    </p>
  );
}

export function EmptyState({
  title,
  description,
  action,
  className,
}: {
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center text-center py-16 px-4 rounded-3xl bg-beige/50 border border-beige-dark",
        className
      )}
    >
      <PackageSearch className="w-12 h-12 text-choc-500 mb-4" aria-hidden="true" />
      <h3 className="font-display text-xl text-choc-800 mb-2">{title}</h3>
      {description && <p className="text-choc-600 max-w-md">{description}</p>}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "center" | "left";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "max-w-2xl mb-10 md:mb-14",
        align === "center" ? "mx-auto text-center" : "text-left",
        className
      )}
    >
      {eyebrow && (
        <span className="inline-block text-xs md:text-sm font-semibold tracking-[0.2em] uppercase text-pink-700 mb-3">
          {eyebrow}
        </span>
      )}
      <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-choc-900 text-balance">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-choc-600 text-base md:text-lg text-balance">
          {description}
        </p>
      )}
    </div>
  );
}
