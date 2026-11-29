import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { ArrowUpRight } from "lucide-react";
import { forwardRef } from "react";
import { cn } from "@/lib/utils";

const button = cva(
  "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-[background-color,box-shadow,transform,color] duration-200 ease-out active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        /** Bright blue pill: "Contact Us", "Start Your Journey" */
        primary: "bg-blue-500 text-white shadow-cta hover:bg-blue-600",
        /** White pill on blue */
        light: "bg-white text-blue-800 hover:bg-blue-100",
        /** Outline on blue */
        ghost: "border border-glass-blue-border text-on-blue hover:bg-white/10",
        /** Dashboard orange */
        orange: "bg-orange text-white shadow-orange hover:brightness-105",
      },
      size: {
        sm: "h-9 px-4 text-sm",
        md: "h-11 px-5 text-sm",
        lg: "h-14 px-7 text-base",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

export interface PillButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof button> {
  asChild?: boolean;
  /** Adds the ↗ arrow used throughout the landing page. */
  arrow?: boolean;
}

export const PillButton = forwardRef<HTMLButtonElement, PillButtonProps>(
  ({ className, variant, size, asChild, arrow, children, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp ref={ref} className={cn(button({ variant, size }), className)} {...props}>
        {asChild ? (
          children
        ) : (
          <>
            {children}
            {arrow && <ArrowUpRight aria-hidden className="size-4" strokeWidth={2.25} />}
          </>
        )}
      </Comp>
    );
  },
);
PillButton.displayName = "PillButton";

const iconButton = cva(
  "inline-flex shrink-0 items-center justify-center rounded-full transition-colors duration-200",
  {
    variants: {
      tone: {
        glass: "border border-glass-blue-border bg-white/10 text-white hover:bg-white/20",
        solid: "bg-white/15 text-white hover:bg-white/25",
        card: "bg-card text-ink shadow-card hover:text-orange",
        panel: "bg-white/10 text-on-panel hover:bg-white/20",
        blue: "bg-blue-500 text-white hover:bg-blue-600",
        subtle: "text-ink-2 hover:bg-hairline hover:text-ink",
      },
      size: { sm: "size-8", md: "size-10", lg: "size-12" },
    },
    defaultVariants: { tone: "glass", size: "md" },
  },
);

export interface IconButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof iconButton> {
  /** Required: icon-only controls need an accessible name. */
  label: string;
}

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ className, tone, size, label, children, type = "button", ...props }, ref) => (
    <button
      ref={ref}
      type={type}
      aria-label={label}
      title={label}
      className={cn(iconButton({ tone, size }), className)}
      {...props}
    >
      {children}
    </button>
  ),
);
IconButton.displayName = "IconButton";
