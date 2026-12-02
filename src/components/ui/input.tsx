import { cn } from "@/lib/cn";

export const fieldClass =
  "w-full rounded-control border border-input bg-card px-4 text-base text-foreground placeholder:text-muted transition-colors disabled:bg-subtle/50 disabled:text-muted aria-[invalid=true]:border-danger aria-[invalid=true]:bg-danger-bg/40";

export function Input({ className, type = "text", ...props }: React.ComponentProps<"input">) {
  return <input type={type} className={cn(fieldClass, "h-12", className)} {...props} />;
}
