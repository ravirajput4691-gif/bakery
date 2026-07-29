import { ButtonHTMLAttributes, AnchorHTMLAttributes, forwardRef } from "react";
import Link from "next/link";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

const baseStyles =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-300 ease-out disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98] hover:scale-[1.02] btn-shine";

const variantStyles = {
  primary:
    "bg-choc-800 text-warm-white hover:bg-choc-900 shadow-md shadow-choc-900/10 hover:shadow-xl hover:shadow-choc-600/30",
  secondary:
    "bg-pink-500 text-warm-white hover:bg-pink-700 shadow-md shadow-pink-700/15 hover:shadow-xl hover:shadow-pink-500/40",
  outline:
    "border-2 border-choc-800 text-choc-800 hover:bg-choc-800 hover:text-warm-white bg-transparent hover:shadow-lg hover:shadow-choc-600/20",
  ghost: "text-choc-800 hover:bg-beige",
  whatsapp: "bg-[#25D366] text-white hover:bg-[#1fb855] shadow-md shadow-green-900/10 hover:shadow-xl hover:shadow-green-500/30",
};

const sizeStyles = {
  sm: "text-sm px-4 py-2",
  md: "text-sm md:text-base px-5 py-2.5 md:px-6 md:py-3",
  lg: "text-base md:text-lg px-7 py-3.5 md:px-8 md:py-4",
  icon: "p-2.5",
};

type Variant = keyof typeof variantStyles;
type Size = keyof typeof sizeStyles;

interface CommonProps {
  variant?: Variant;
  size?: Size;
  isLoading?: boolean;
  className?: string;
}

type ButtonAsButton = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

type ButtonAsLink = CommonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
    external?: boolean;
  };

type ButtonProps = ButtonAsButton | ButtonAsLink;

export const Button = forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(
  (
    { variant = "primary", size = "md", isLoading, className, children, ...props },
    ref
  ) => {
    const classes = cn(baseStyles, variantStyles[variant], sizeStyles[size], className);

    if ("href" in props && props.href) {
      const { href, external, ...anchorProps } = props as ButtonAsLink;
      if (external) {
        return (
          <a
            ref={ref as React.Ref<HTMLAnchorElement>}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={classes}
            {...anchorProps}
          >
            {children}
          </a>
        );
      }
      return (
        <Link
          ref={ref as React.Ref<HTMLAnchorElement>}
          href={href}
          className={classes}
          {...(anchorProps as Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href">)}
        >
          {children}
        </Link>
      );
    }

    const { disabled, ...buttonProps } = props as ButtonAsButton;
    return (
      <button
        ref={ref as React.Ref<HTMLButtonElement>}
        className={classes}
        disabled={disabled || isLoading}
        {...buttonProps}
      >
        {isLoading && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
