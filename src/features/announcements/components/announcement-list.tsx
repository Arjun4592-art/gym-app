"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { toast } from "@/components/ui/toast";
import { EmptyState } from "@/components/common/empty-state";
import { PageHeader } from "@/components/common/page-header";
import { MegaphoneIcon, PlusIcon } from "@/components/icons";
import { SAMPLE_TODAY } from "@/data/sample-db";
import { formatDate } from "@/lib/format";
import { useLocale } from "@/lib/i18n/locale-provider";
import { localized } from "@/lib/i18n/localized";
import { riseStyle } from "@/lib/motion";
import type { Announcement } from "@/types/content";
import { AnnouncementForm } from "./announcement-form";

export function AnnouncementList({ initial }: { initial: Announcement[] }) {
  const { locale, t } = useLocale();
  const [items, setItems] = useState(initial);
  const [adding, setAdding] = useState(false);
  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title={t("announcements.title")}
        subtitle={t("announcements.subtitle")}
        actions={<Button onClick={() => setAdding(true)}><PlusIcon size={18} />{t("announcements.add")}</Button>}
      />
      {items.length === 0 ? (
        <EmptyState icon={<MegaphoneIcon size={32} />} title={t("announcements.empty")} />
      ) : (
        <ul className="flex max-w-3xl flex-col gap-4">
          {items.map((a, i) => (
            <li key={a.id}>
              <Card tone={a.pinned ? "dark" : "default"} style={riseStyle(i)} className="rise flex flex-col gap-3 p-6 ring-1 ring-ink/[0.04]">
                <div className="flex items-center justify-between gap-3">
                  <span className={a.pinned ? "text-sm text-on-dark-muted" : "text-sm text-muted"}>{formatDate(a.date)}</span>
                  {a.pinned && <Badge tone="lime">{t("announcements.pinned")}</Badge>}
                </div>
                <h3 className="text-xl font-bold leading-snug">{localized(a.title, locale)}</h3>
                <p className={a.pinned ? "text-sm text-on-dark-muted" : "text-sm text-muted"}>{localized(a.body, locale)}</p>
              </Card>
            </li>
          ))}
        </ul>
      )}
      <AnnouncementForm
        open={adding}
        onOpenChange={setAdding}
        onSave={(v) => {
          setItems((list) => [{ id: `an-${list.length + 1}`, date: SAMPLE_TODAY, ...v }, ...list]);
          toast(t("announcements.published"));
        }}
      />
    </div>
  );
}
