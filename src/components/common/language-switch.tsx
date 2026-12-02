"use client";

import { cn } from "@/lib/cn";
import { useLocale } from "@/lib/i18n/locale-provider";
import type { Locale } from "@/lib/i18n/messages";

const options: { value: Locale; label: string }[] = [
  { value: "en", label: "EN" },
  { value: "hi-Latn", label: "Hinglish" },
];

/** Two-option switch. Takes effect at once, without a reload. */
export function LanguageSwitch({ tone = "light", className }: { tone?: "light" | "dark"; className?: string }) {
  const { locale, setLocale, t } = useLocale();
  return (
    <div
      role="radiogroup"
      aria-label={t("common.language")}
      className={cn("inline-flex rounded-full p-1", tone === "light" ? "bg-subtle/70" : "bg-ink-raised", className)}
    >
      {options.map(({ value, label }) => {
        const active = locale === value;
        return (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => setLocale(value)}
            className={cn(
              "h-9 min-w-11 rounded-full px-3 text-xs font-semibold transition-colors",
              active
                ? tone === "light"
                  ? "bg-ink text-on-dark"
                  : "bg-primary text-on-primary"
                : tone === "light"
                  ? "text-muted hover:text-foreground"
                  : "text-on-dark-muted hover:text-on-dark",
            )}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}
