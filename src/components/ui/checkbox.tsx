import { cn } from "@/lib/cn";
import { CheckIcon } from "@/components/icons";

/** Native checkbox, drawn custom. The real input stays focusable for keyboards and screen readers. */
export function Checkbox({ className, ...props }: Omit<React.ComponentProps<"input">, "type">) {
  return (
    <span className={cn("relative inline-flex size-6 shrink-0", className)}>
      <input
        type="checkbox"
        className="peer absolute inset-0 size-full cursor-pointer appearance-none rounded-md border border-input bg-card transition-colors checked:border-ink checked:bg-ink"
        {...props}
      />
      <CheckIcon
        size={16}
        strokeWidth={2.6}
        className="pointer-events-none absolute left-1 top-1 text-primary opacity-0 transition-opacity peer-checked:opacity-100"
      />
    </span>
  );
}
