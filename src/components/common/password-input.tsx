"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { EyeIcon } from "@/components/icons";
import { cn } from "@/lib/cn";
import { useT } from "@/lib/i18n/locale-provider";

type PasswordInputProps = Omit<React.ComponentProps<"input">, "type">;

/** Password field with a show/hide button. The button is a real button with a label, reachable by keyboard. */
export function PasswordInput({ className, ...props }: PasswordInputProps) {
  const t = useT();
  const [visible, setVisible] = useState(false);
  return (
    <div className="relative">
      <Input type={visible ? "text" : "password"} className={cn("pr-14", className)} {...props} />
      <button
        type="button"
        onClick={() => setVisible((v) => !v)}
        aria-label={visible ? t("auth.hide") : t("auth.show")}
        aria-pressed={visible}
        className={cn("absolute right-1.5 top-1/2 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full transition-colors hover:bg-subtle", visible ? "text-foreground" : "text-muted")}
      >
        <EyeIcon size={20} filled={visible} />
      </button>
    </div>
  );
}
