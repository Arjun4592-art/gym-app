import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/cn";

const cardVariants = cva("rounded-panel", {
  variants: {
    tone: {
      default: "bg-card text-foreground",
      outline: "border border-subtle bg-card text-foreground",
      dark: "on-dark bg-ink text-on-dark",
      lime: "bg-primary text-on-primary",
    },
    padding: {
      none: "",
      default: "p-4 md:p-6",
    },
  },
  defaultVariants: { tone: "default", padding: "default" },
});

type CardProps = React.ComponentProps<"div"> & VariantProps<typeof cardVariants>;

export function Card({ className, tone, padding, ...props }: CardProps) {
  return <div className={cn(cardVariants({ tone, padding }), className)} {...props} />;
}
