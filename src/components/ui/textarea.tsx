import { cn } from "@/lib/cn";
import { fieldClass } from "./input";

export function Textarea({ className, rows = 4, ...props }: React.ComponentProps<"textarea">) {
  return <textarea rows={rows} className={cn(fieldClass, "min-h-24 resize-y py-3", className)} {...props} />;
}
