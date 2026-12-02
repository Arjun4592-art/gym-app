"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { FormField } from "@/components/common/form-field";
import { bodyParts } from "@/data/sample-exercises";
import { useT } from "@/lib/i18n/locale-provider";
import type { BodyPart, Equipment, Level } from "@/types/content";

const equipmentList: Equipment[] = ["barbell", "dumbbell", "cable", "machine", "bodyweight", "other"];
const levels: Level[] = ["beginner", "intermediate", "advanced"];

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (exercise: { name: string; bodyPart: BodyPart; equipment: Equipment; level: Level }) => void;
};

export function ExerciseForm({ open, onOpenChange, onSave }: Props) {
  const t = useT();
  const [name, setName] = useState("");
  const [bodyPart, setBodyPart] = useState<BodyPart>("chest");
  const [equipment, setEquipment] = useState<Equipment>("dumbbell");
  const [level, setLevel] = useState<Level>("beginner");
  const [error, setError] = useState<string>();

  function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!name.trim()) return setError(t("exercises.nameRequired"));
    onSave({ name: name.trim(), bodyPart, equipment, level });
    setName("");
    setError(undefined);
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent closeLabel={t("common.close")}>
        <form onSubmit={submit} noValidate>
          <DialogTitle className="pr-10 text-2xl font-bold leading-tight">{t("exercises.formTitle")}</DialogTitle>
          <DialogDescription className="mt-2 text-sm text-muted">{t("exercises.formHint")}</DialogDescription>
          <div className="mt-6 flex flex-col gap-4">
            <FormField label={t("exercises.name")} error={error}>
              {(a) => <Input {...a} value={name} placeholder={t("exercises.namePlaceholder")} onChange={(e) => setName(e.target.value)} autoComplete="off" />}
            </FormField>
            <div className="grid gap-4 sm:grid-cols-2">
              <FormField label={t("exercises.bodyPart")}>
                {(a) => <Select {...a} value={bodyPart} onChange={(e) => setBodyPart(e.target.value as BodyPart)}>{bodyParts.map((b) => <option key={b} value={b}>{t(`bodyPart.${b}`)}</option>)}</Select>}
              </FormField>
              <FormField label={t("exercises.equipment")}>
                {(a) => <Select {...a} value={equipment} onChange={(e) => setEquipment(e.target.value as Equipment)}>{equipmentList.map((q) => <option key={q} value={q}>{t(`equipment.${q}`)}</option>)}</Select>}
              </FormField>
            </div>
            <FormField label={t("exercises.level")}>
              {(a) => <Select {...a} value={level} onChange={(e) => setLevel(e.target.value as Level)}>{levels.map((l) => <option key={l} value={l}>{t(`level.${l}`)}</option>)}</Select>}
            </FormField>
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
