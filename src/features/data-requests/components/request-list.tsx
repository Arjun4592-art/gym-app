"use client";

import Link from "next/link";
import { useState } from "react";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { toast } from "@/components/ui/toast";
import { EmptyState } from "@/components/common/empty-state";
import { PageHeader } from "@/components/common/page-header";
import { CheckCircleIcon, ClockIcon, InfoIcon, ShieldIcon } from "@/components/icons";
import { formatDate } from "@/lib/format";
import { useT } from "@/lib/i18n/locale-provider";
import { riseStyle } from "@/lib/motion";
import type { DataRequest } from "@/types/content";

export function RequestList({ initial }: { initial: DataRequest[] }) {
  const t = useT();
  const [items, setItems] = useState(initial);
  const markDone = (id: string) => {
    setItems((list) => list.map((r) => (r.id === id ? { ...r, status: "done" } : r)));
    toast(t("requests.marked"));
  };
  return (
    <div className="flex flex-col gap-8">
      <PageHeader title={t("requests.title")} subtitle={t("requests.subtitle")} />
      {items.length === 0 ? (
        <EmptyState icon={<ShieldIcon size={32} />} title={t("requests.empty")} />
      ) : (
        <ul className="grid gap-4 md:gap-6 lg:grid-cols-2">
          {items.map((r, i) => (
            <li key={r.id}>
              <Card style={riseStyle(i)} className="rise flex h-full flex-col gap-4 p-6 ring-1 ring-ink/[0.04]">
                <div className="flex items-center gap-3">
                  <Avatar name={r.memberName} size="md" />
                  <div className="min-w-0 flex-1">
                    <Link href={`/owner/members/${r.memberId}`} className="truncate text-base font-bold hover:underline">{r.memberName}</Link>
                    <p className="text-xs text-muted">{t("requests.received", { date: formatDate(r.date) })}</p>
                  </div>
                  <Badge tone={r.status === "open" ? "warning" : "success"}>
                    {r.status === "open" ? <ClockIcon size={14} strokeWidth={2} /> : <CheckCircleIcon size={14} strokeWidth={2} />}
                    {t(r.status === "open" ? "requests.open" : "requests.done")}
                  </Badge>
                </div>
                <div>
                  <Badge tone="info">{t(`requests.kind.${r.kind}`)}</Badge>
                  <p className="mt-3 text-sm text-muted">{r.note}</p>
                </div>
                {r.kind === "deletion" && <p className="flex items-start gap-2 text-xs text-muted"><InfoIcon size={16} className="mt-0.5 shrink-0" />{t("requests.deletionNote")}</p>}
                {r.status === "open" && <Button variant="secondary" className="mt-auto w-fit" onClick={() => markDone(r.id)}>{t("requests.markDone")}</Button>}
              </Card>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
