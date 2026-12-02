import { cn } from "@/lib/cn";
import { ChevronDownIcon } from "@/components/icons";
import { fieldClass } from "./input";

export function Select({ className, children, ...props }: React.ComponentProps<"select">) {
  return (
    <div className="relative">
      <select className={cn(fieldClass, "h-12 appearance-none pr-11", className)} {...props}>
        {children}
      </select>
      <ChevronDownIcon
        size={18}
        className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted"
      />
    </div>
  );
}
