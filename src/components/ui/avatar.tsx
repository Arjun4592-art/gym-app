import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/cn";
import { initials } from "@/lib/format";

const avatarVariants = cva("inline-flex shrink-0 items-center justify-center rounded-full font-bold", {
  variants: {
    size: {
      sm: "size-9 text-xs",
      md: "size-11 text-sm",
      lg: "size-14 text-lg",
      xl: "size-20 text-2xl",
    },
  },
  defaultVariants: { size: "md" },
});

const tones = [
  "bg-primary text-on-primary",
  "bg-ink text-on-dark",
  "bg-info-bg text-info",
  "bg-warning-bg text-warning",
  "bg-success-bg text-success",
];

function toneFor(name: string) {
  let hash = 0;
  for (const char of name) hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
  return tones[hash % tones.length];
}

type AvatarProps = { name: string; className?: string } & VariantProps<typeof avatarVariants>;

/** Round avatar with initials. Colour is picked from the name so each person keeps the same one. */
export function Avatar({ name, size, className }: AvatarProps) {
  return (
    <span aria-hidden="true" className={cn(avatarVariants({ size }), toneFor(name), className)}>
      {initials(name)}
    </span>
  );
}
