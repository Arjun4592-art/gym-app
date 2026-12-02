"use client";

import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { FormField } from "@/components/common/form-field";
import { InfoIcon } from "@/components/icons";
import { useT } from "@/lib/i18n/locale-provider";
import type { MemberFormErrors, MemberFormValues } from "../schemas";

type Props = {
  values: MemberFormValues;
  errors: MemberFormErrors;
  onChange: <K extends keyof MemberFormValues>(key: K, value: MemberFormValues[K]) => void;
};

/** Shown only for members under 18. Guardian consent is recorded with the member. */
export function GuardianFields({ values, errors, onChange }: Props) {
  const t = useT();
  const err = (key: keyof MemberFormValues) => (errors[key] ? t(`memberForm.${errors[key]!}`) : undefined);
  return (
    <fieldset className="flex flex-col gap-4 rounded-panel bg-info-bg p-5">
      <legend className="sr-only">{t("memberForm.guardian")}</legend>
      <p className="flex items-start gap-2 text-sm font-medium text-info">
        <InfoIcon size={18} className="mt-0.5 shrink-0" />
        {t("memberForm.guardianNote")}
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField label={t("memberForm.guardianName")} error={err("guardianName")}>
          {(a) => <Input {...a} value={values.guardianName} onChange={(e) => onChange("guardianName", e.target.value)} autoComplete="off" />}
        </FormField>
        <FormField label={t("memberForm.guardianPhone")} error={err("guardianPhone")}>
          {(a) => <Input {...a} inputMode="numeric" maxLength={10} value={values.guardianPhone} onChange={(e) => onChange("guardianPhone", e.target.value.replace(/\D/g, ""))} />}
        </FormField>
      </div>
      <label className="flex cursor-pointer items-start gap-3 text-sm font-medium">
        <Checkbox checked={values.guardianConsent} onChange={(e) => onChange("guardianConsent", e.target.checked)} aria-invalid={errors.guardianConsent ? true : undefined} />
        <span>{t("memberForm.guardianConsent")}</span>
      </label>
      {errors.guardianConsent && <p role="alert" className="text-xs font-medium text-danger">{t("memberForm.consentRequired")}</p>}
    </fieldset>
  );
}
