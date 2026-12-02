"use client";

import * as RadixDialog from "@radix-ui/react-dialog";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/cn";
import { CloseIcon } from "@/components/icons";

export const Dialog = RadixDialog.Root;
export const DialogTrigger = RadixDialog.Trigger;
export const DialogClose = RadixDialog.Close;
export const DialogTitle = RadixDialog.Title;
export const DialogDescription = RadixDialog.Description;

const contentVariants = cva("fixed z-50 bg-card text-foreground shadow-float focus:outline-none", {
  variants: {
    // Centered modal on desktop, bottom sheet on phones.
    variant: {
      modal:
        "inset-x-0 bottom-0 max-h-[92dvh] overflow-y-auto rounded-t-shell p-6 animate-sheet-up data-[state=closed]:animate-sheet-down md:inset-x-auto md:bottom-auto md:left-1/2 md:top-1/2 md:w-[min(92vw,520px)] md:-translate-x-1/2 md:-translate-y-1/2 md:rounded-shell md:p-8 md:animate-dialog-in md:data-[state=closed]:animate-dialog-out",
      panel:
        "inset-y-0 right-0 w-full overflow-y-auto p-0 animate-panel-in data-[state=closed]:animate-panel-out sm:w-[min(100vw,500px)] sm:rounded-l-shell",
      drawer:
        "inset-y-0 left-0 w-[min(86vw,340px)] overflow-y-auto rounded-r-shell p-6 animate-drawer-in data-[state=closed]:animate-drawer-out",
    },
  },
  defaultVariants: { variant: "modal" },
});

type DialogContentProps = React.ComponentProps<typeof RadixDialog.Content> &
  VariantProps<typeof contentVariants> & { closeLabel: string };

export function DialogContent({ className, variant, children, closeLabel, ...props }: DialogContentProps) {
  return (
    <RadixDialog.Portal>
      <RadixDialog.Overlay className="fixed inset-0 z-50 bg-ink/50 backdrop-blur-[2px] animate-overlay-in data-[state=closed]:animate-overlay-out" />
      <RadixDialog.Content className={cn(contentVariants({ variant }), className)} {...props}>
        {children}
        <RadixDialog.Close
          aria-label={closeLabel}
          className="absolute right-4 top-4 inline-flex size-11 items-center justify-center rounded-full text-muted transition-colors hover:bg-subtle hover:text-foreground md:right-5 md:top-5"
        >
          <CloseIcon size={20} />
        </RadixDialog.Close>
      </RadixDialog.Content>
    </RadixDialog.Portal>
  );
}
