"use client";

import { Button } from "@/components/ui/button";
import { AlertCircleIcon } from "@/components/icons";
import { useT } from "@/lib/i18n/locale-provider";
import { EmptyState } from "./empty-state";

export function ErrorState({ title, onRetry }: { title?: string; onRetry?: () => void }) {
  const t = useT();
  return (
    <EmptyState
      icon={<AlertCircleIcon size={32} className="text-danger" />}
      title={title ?? t("common.error")}
      action={onRetry && <Button variant="outline" onClick={onRetry}>{t("common.tryAgain")}</Button>}
    />
  );
}
