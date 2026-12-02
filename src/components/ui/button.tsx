import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/cn";

export const buttonVariants = cva(
  "inline-flex shrink-0 select-none items-center justify-center gap-2 whitespace-nowrap font-semibold transition-[background-color,transform,box-shadow] duration-150 active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary: "bg-primary text-on-primary hover:bg-primary-hover hover:shadow-[0_10px_28px_-10px_rgb(170_220_20/0.95)]",
        secondary: "bg-ink text-on-dark hover:bg-ink-raised",
        outline: "border border-input bg-card text-foreground hover:bg-subtle/60",
        ghost: "text-foreground hover:bg-subtle/70",
        destructive: "bg-danger text-white hover:brightness-95",
      },
      size: {
        default: "h-11 rounded-control px-5 text-[15px] md:h-10",
        lg: "h-12 rounded-control px-6 text-base",
        icon: "size-11 rounded-full",
        pill: "h-11 rounded-full px-5 text-[15px] md:h-10",
      },
    },
    defaultVariants: { variant: "primary", size: "default" },
  },
);

type ButtonProps = React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & { loading?: boolean };

export function Button({ className, variant, size, loading, disabled, children, ...props }: ButtonProps) {
  return (
    <button
      className={cn(buttonVariants({ variant, size }), className)}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {loading && (
        <span className="size-4 animate-spin-slow rounded-full border-2 border-current border-t-transparent" />
      )}
      {children}
    </button>
  );
}
