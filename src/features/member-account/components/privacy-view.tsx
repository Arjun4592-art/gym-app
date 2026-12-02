"use client";

import Link from "next/link";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/components/ui/toast";
import { FormField } from "@/components/common/form-field";
import { PageHeader } from "@/components/common/page-header";
import { SectionCard } from "@/components/common/section-card";
import { ArrowLeftIcon, CheckIcon, InfoIcon } from "@/components/icons";
import { SAMPLE_TODAY } from "@/data/sample-db";
import { formatDate } from "@/lib/format";
import { useT } from "@/lib/i18n/locale-provider";
import type { MessageKey } from "@/lib/i18n/messages";
import type { DataRequest } from "@/types/content";

type Kind = DataRequest["kind"];
const stored: MessageKey[] = ["privacyData.storedProfile", "privacyData.storedAttendance", "privacyData.storedPayments", "privacyData.storedWorkouts", "privacyData.storedProgress", "privacyData.storedHealth"];
const kindLabel: Record<Kind, MessageKey> = { access: "privacyData.kindAccess", correction: "privacyData.kindCorrection", deletion: "privacyData.kindDeletion" };

export function PrivacyView() {
  const t = useT();
  const [kind, setKind] = useState<Kind>("access");
  const [note, setNote] = useState("");
  const [sent, setSent] = useState<{ id: string; kind: Kind; note: string; date: string }[]>([]);

  function submit(event: React.FormEvent) {
    event.preventDefault();
    setSent((list) => [{ id: String(list.length + 1), kind, note: note.trim(), date: SAMPLE_TODAY }, ...list]);
    setNote("");
    toast(t("privacyData.sent"));
  }

  return (
    <div className="flex flex-col gap-6">
      <Link href="/member/profile" className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-muted transition-colors hover:text-foreground">
        <ArrowLeftIcon size={18} />{t("privacyData.back")}
      </Link>
      <PageHeader title={t("privacyData.title")} subtitle={t("privacyData.intro")} />
      <SectionCard title={t("privacyData.seeTitle")} className="ring-1 ring-ink/[0.04]">
        <ul className="flex flex-col gap-3">
          {stored.map((key) => (
            <li key={key} className="flex items-start gap-3 text-sm">
              <span className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-success-bg text-success"><CheckIcon size={14} strokeWidth={2.5} /></span>
              {t(key)}
            </li>
          ))}
        </ul>
      </SectionCard>
      <SectionCard title={t("privacyData.ask")} className="ring-1 ring-ink/[0.04]">
        <form onSubmit={submit} noValidate className="flex flex-col gap-4">
          <FormField label={t("privacyData.ask")}>
            {(a) => (
              <Select {...a} value={kind} onChange={(e) => setKind(e.target.value as Kind)}>
                {(Object.keys(kindLabel) as Kind[]).map((k) => <option key={k} value={k}>{t(kindLabel[k])}</option>)}
              </Select>
            )}
          </FormField>
          <FormField label={t("privacyData.note")}>
            {(a) => <Textarea {...a} rows={3} value={note} placeholder={t("privacyData.notePlaceholder")} onChange={(e) => setNote(e.target.value)} />}
          </FormField>
          {kind === "deletion" && <p className="flex items-start gap-2 text-sm text-muted"><InfoIcon size={18} className="mt-0.5 shrink-0" />{t("privacyData.deletionNote")}</p>}
          <Button type="submit" size="lg">{t("privacyData.send")}</Button>
        </form>
      </SectionCard>
      <SectionCard title={t("privacyData.history")} className="ring-1 ring-ink/[0.04]">
        {sent.length === 0 ? (
          <p className="text-sm text-muted">{t("privacyData.none")}</p>
        ) : (
          <ul className="divide-y divide-subtle">
            {sent.map((r) => (
              <li key={r.id} className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0">
                <div className="min-w-0"><p className="text-sm font-semibold">{t(kindLabel[r.kind])}</p><p className="truncate text-xs text-muted">{formatDate(r.date)}{r.note && ` · ${r.note}`}</p></div>
                <Badge tone="warning">{t("requests.open")}</Badge>
              </li>
            ))}
          </ul>
        )}
      </SectionCard>
    </div>
  );
}
