import { cn } from "@/lib/cn";

/** Brand mark: a bold geometric K. Replace with the final logo when it exists. */
export function LogoMark({ className, size = 28 }: { className?: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 28 28"
      fill="none"
      stroke="currentColor"
      strokeWidth="3.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn(className)}
    >
      <path d="M8 5v18M21 5l-9.5 9.2L21.5 23" />
    </svg>
  );
}
