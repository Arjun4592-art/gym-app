"use client";

import { Textarea } from "@/components/ui/textarea";
import { FormField } from "@/components/common/form-field";
import { useT } from "@/lib/i18n/locale-provider";

type Props = { value: string; onChange: (value: string) => void };

export function HealthDeclarationForm({ value, onChange }: Props) {
  const t = useT();
  return (
    <FormField className="[&>label]:sr-only" label={t("memberForm.health")} hint={t("memberForm.healthHint")} optionalLabel={t("common.optional")}>
      {(a) => <Textarea {...a} value={value} placeholder={t("memberForm.healthPlaceholder")} onChange={(e) => onChange(e.target.value)} />}
    </FormField>
  );
}
