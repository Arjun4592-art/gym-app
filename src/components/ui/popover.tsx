"use client";

import * as RadixPopover from "@radix-ui/react-popover";
import { cn } from "@/lib/cn";

export const Popover = RadixPopover.Root;
export const PopoverTrigger = RadixPopover.Trigger;

export function PopoverContent({ className, align = "end", sideOffset = 12, ...props }: React.ComponentProps<typeof RadixPopover.Content>) {
  return (
    <RadixPopover.Portal>
      <RadixPopover.Content
        align={align}
        sideOffset={sideOffset}
        className={cn(
          "z-50 w-[min(92vw,380px)] origin-top-right rounded-panel bg-card p-2 text-foreground shadow-float ring-1 ring-ink/5 focus:outline-none",
          "data-[state=open]:animate-dialog-pop data-[state=closed]:animate-dialog-pop-out",
          className,
        )}
        {...props}
      />
    </RadixPopover.Portal>
  );
}
