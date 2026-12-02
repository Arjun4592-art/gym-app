"use client";

import Link from "next/link";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { FormField } from "@/components/common/form-field";
import { PageHeader } from "@/components/common/page-header";
import { ArrowLeftIcon, InfoIcon } from "@/components/icons";
import { useT } from "@/lib/i18n/locale-provider";
import { bmiCategory, bmiOf, type BmiCategory } from "../bmi";

type Props = { defaults: { heightCm: number; weightKg: number; age: number } };
type Result = { bmi: number; category: BmiCategory; minor: boolean };

const msg = { under: "msgUnder", healthy: "msgHealthy", over: "msgOver", obese: "msgObese" } as const;
const tone = { under: "info", healthy: "success", over: "warning", obese: "warning" } as const;
const digits = (s: string) => s.replace(/[^\d.]/g, "");

export function BmiCalculator({ defaults }: Props) {
  const t = useT();
  const [height, setHeight] = useState(String(defaults.heightCm));
  const [weight, setWeight] = useState(String(defaults.weightKg));
  const [age, setAge] = useState(String(defaults.age));
  const [error, setError] = useState<string>();
  const [result, setResult] = useState<Result | null>(null);

  function submit(event: React.FormEvent) {
    event.preventDefault();
    const h = Number(height), w = Number(weight), a = Number(age);
    if (!(h >= 80 && h <= 250 && w >= 20 && w <= 300 && a >= 5 && a <= 100)) {
      setResult(null);
      return setError(t("bmi.invalid"));
    }
    setError(undefined);
    const bmi = bmiOf(h, w);
    setResult({ bmi, category: bmiCategory(bmi), minor: a < 18 });
  }

  return (
    <div className="flex flex-col gap-6">
      <Link href="/member/profile" className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-muted transition-colors hover:text-foreground">
        <ArrowLeftIcon size={18} />{t("bmi.back")}
      </Link>
      <PageHeader title={t("bmi.title")} subtitle={t("bmi.subtitle")} />
      <Card className="ring-1 ring-ink/[0.04]">
        <form onSubmit={submit} noValidate className="flex flex-col gap-4">
          <div className="grid gap-4 sm:grid-cols-3">
            <FormField label={t("bmi.height")}>{(a) => <Input {...a} inputMode="decimal" value={height} onChange={(e) => setHeight(digits(e.target.value))} />}</FormField>
            <FormField label={t("bmi.weight")}>{(a) => <Input {...a} inputMode="decimal" value={weight} onChange={(e) => setWeight(digits(e.target.value))} />}</FormField>
            <FormField label={t("bmi.age")}>{(a) => <Input {...a} inputMode="numeric" value={age} onChange={(e) => setAge(digits(e.target.value))} />}</FormField>
          </div>
          {error && <p role="alert" className="text-sm font-medium text-danger">{error}</p>}
          <Button type="submit" size="lg">{t("bmi.calculate")}</Button>
        </form>
      </Card>
      {result && (
        <Card tone="dark" className="flex flex-col gap-3" role="status">
          <p className="text-4xl font-bold">{t("bmi.result", { value: result.bmi })}</p>
          {result.minor ? (
            <p className="text-sm text-on-dark-muted">{t("bmi.minorNote")}</p>
          ) : (
            <>
              <Badge tone={tone[result.category]} className="w-fit">{t(`bmi.${result.category}`)}</Badge>
              <p className="text-sm text-on-dark-muted">{t(`bmi.${msg[result.category]}`)}</p>
            </>
          )}
        </Card>
      )}
      <p className="flex items-start gap-2 text-sm text-muted"><InfoIcon size={18} className="mt-0.5 shrink-0" />{t("safety.bmi")}</p>
    </div>
  );
}
