"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { FormField } from "@/components/common/form-field";
import { useT } from "@/lib/i18n/locale-provider";
import type { L } from "@/types/content";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (value: { title: L; body: L; pinned: boolean }) => void;
};

export function AnnouncementForm({ open, onOpenChange, onSave }: Props) {
  const t = useT();
  const [titleEn, setTitleEn] = useState("");
  const [titleHi, setTitleHi] = useState("");
  const [bodyEn, setBodyEn] = useState("");
  const [bodyHi, setBodyHi] = useState("");
  const [pinned, setPinned] = useState(false);
  const [error, setError] = useState<string>();

  function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!titleEn.trim() && !titleHi.trim()) return setError(t("announcements.needOne"));
    onSave({ title: { en: titleEn.trim() || titleHi.trim(), hi: titleHi.trim() }, body: { en: bodyEn.trim() || bodyHi.trim(), hi: bodyHi.trim() }, pinned });
    setTitleEn(""); setTitleHi(""); setBodyEn(""); setBodyHi(""); setPinned(false); setError(undefined);
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent closeLabel={t("common.close")}>
        <form onSubmit={submit} noValidate>
          <DialogTitle className="pr-10 text-2xl font-bold leading-tight">{t("announcements.formTitle")}</DialogTitle>
          <DialogDescription className="mt-2 text-sm text-muted">{t("announcements.formHint")}</DialogDescription>
          <div className="mt-6 flex flex-col gap-4">
            <FormField label={t("announcements.titleEn")} error={error}>{(a) => <Input {...a} value={titleEn} onChange={(e) => setTitleEn(e.target.value)} />}</FormField>
            <FormField label={t("announcements.bodyEn")}>{(a) => <Textarea {...a} rows={3} value={bodyEn} onChange={(e) => setBodyEn(e.target.value)} />}</FormField>
            <FormField label={t("announcements.titleHi")}>{(a) => <Input {...a} value={titleHi} onChange={(e) => setTitleHi(e.target.value)} />}</FormField>
            <FormField label={t("announcements.bodyHi")}>{(a) => <Textarea {...a} rows={3} value={bodyHi} onChange={(e) => setBodyHi(e.target.value)} />}</FormField>
            <label className="flex items-center gap-3 text-sm font-semibold">
              <Checkbox checked={pinned} onChange={(e) => setPinned(e.target.checked)} />
              {t("announcements.pin")}
            </label>
          </div>
          <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <DialogClose asChild><Button type="button" variant="ghost">{t("common.cancel")}</Button></DialogClose>
            <Button type="submit">{t("common.save")}</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
