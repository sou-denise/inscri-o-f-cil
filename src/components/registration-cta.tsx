import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

import { FORM_LABEL, FORM_URL } from "@/lib/registration";
import { cn } from "@/lib/utils";

const variants = {
  solid:
    "bg-primary text-primary-foreground shadow-clay hover:bg-primary/90 focus-visible:ring-primary",
  outline:
    "border border-primary/40 text-primary hover:border-primary hover:bg-primary/5 focus-visible:ring-primary",
  ink: "bg-ink-foreground text-ink hover:bg-ink-foreground/90 focus-visible:ring-ink-foreground",
} as const;

type RegistrationCTAProps = {
  children?: ReactNode;
  className?: string;
  variant?: keyof typeof variants;
  size?: "md" | "lg";
};

/**
 * The one way onto the registration form: opens the Google Form in a new tab so a
 * client never loses the page she is reading.
 */
export function RegistrationCTA({
  children = FORM_LABEL,
  className,
  variant = "solid",
  size = "md",
}: RegistrationCTAProps) {
  return (
    <a
      href={FORM_URL}
      target="_blank"
      rel="noopener noreferrer"
      data-registration-cta="true"
      className={cn(
        "group inline-flex items-center justify-center gap-2 rounded-sm font-medium tracking-[0.14em] uppercase transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        size === "lg" ? "px-8 py-4 text-[0.8rem]" : "px-5 py-3 text-[0.7rem]",
        variants[variant],
        className,
      )}
    >
      {children}
      <ArrowUpRight
        className={cn(
          "transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5",
          size === "lg" ? "size-4" : "size-3.5",
        )}
        aria-hidden="true"
      />
    </a>
  );
}
