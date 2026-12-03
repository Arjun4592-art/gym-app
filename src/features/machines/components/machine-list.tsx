"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "@/components/ui/toast";
import { ConfirmDialog } from "@/components/common/confirm-dialog";
import { FormField } from "@/components/common/form-field";
import { SectionCard } from "@/components/common/section-card";
import { MinusIcon, PlusIcon, TrashIcon } from "@/components/icons";
import { cn } from "@/lib/cn";
import { useT } from "@/lib/i18n/locale-provider";
import { machineActions } from "@/lib/stores/machines";
import type { BodyPart, Machine } from "@/types/content";

const parts: BodyPart[] = ["chest", "back", "shoulders", "biceps", "triceps", "legs", "core", "cardio", "fullBody"];

/** The floor list: how many of each machine the gym has. The planner grid reads these numbers. */
export function MachineList({ machines }: { machines: Machine[] }) {
  const t = useT();
  const [removing, setRemoving] = useState<Machine | null>(null);
  const [name, setName] = useState("");
  const [count, setCount] = useState("1");
  const [picked, setPicked] = useState<BodyPart[]>([]);
  const [errors, setErrors] = useState<{ name?: string; parts?: string }>({});

  function add(event: React.FormEvent) {
    event.preventDefault();
    const next = { name: name.trim() ? undefined : t("machines.nameRequired"), parts: picked.length ? undefined : t("machines.partsRequired") };
    setErrors(next);
    if (next.name || next.parts) return;
    machineActions.add({ name: name.trim(), count: Math.max(1, Math.min(99, Number(count) || 1)), bodyParts: picked });
    toast(t("machines.added", { name: name.trim() }));
    setName("");
    setCount("1");
    setPicked([]);
  }

  return (
    <div className="grid items-start gap-4 md:gap-6 lg:grid-cols-[3fr_2fr]">
      <SectionCard title={t("machines.listTitle")} className="ring-1 ring-ink/[0.04]">
        <ul className="divide-y divide-subtle">
          {machines.map((m) => (
            <li key={m.id} className="flex flex-wrap items-center gap-3 py-3 first:pt-0 last:pb-0">
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold">{m.name}</p>
                <p className="truncate text-xs text-muted">{m.bodyParts.map((b) => t(`bodyPart.${b}`)).join(", ")}</p>
              </div>
              <div className="flex items-center gap-1" role="group" aria-label={t("machines.countFor", { name: m.name })}>
                <Button type="button" variant="outline" size="icon" aria-label={t("machines.fewer", { name: m.name })} disabled={m.count <= 1} onClick={() => machineActions.setCount(m.id, m.count - 1)}><MinusIcon size={18} /></Button>
                <span className="w-8 text-center text-base font-bold" aria-live="polite">{m.count}</span>
                <Button type="button" variant="outline" size="icon" aria-label={t("machines.more", { name: m.name })} onClick={() => machineActions.setCount(m.id, m.count + 1)}><PlusIcon size={18} /></Button>
              </div>
              <Button type="button" variant="ghost" size="icon" aria-label={t("machines.remove", { name: m.name })} onClick={() => setRemoving(m)}><TrashIcon size={18} /></Button>
            </li>
          ))}
        </ul>
      </SectionCard>

      <SectionCard title={t("machines.addTitle")} className="ring-1 ring-ink/[0.04]">
        <form onSubmit={add} noValidate className="flex flex-col gap-4">
          <FormField label={t("machines.name")} error={errors.name}>{(a) => <Input {...a} value={name} onChange={(e) => setName(e.target.value)} />}</FormField>
          <FormField label={t("machines.howMany")}>{(a) => <Input {...a} type="number" inputMode="numeric" min={1} max={99} value={count} onChange={(e) => setCount(e.target.value)} />}</FormField>
          <fieldset>
            <legend className="mb-2 text-sm font-semibold">{t("machines.trains")}</legend>
            <div className="flex flex-wrap gap-2">
              {parts.map((p) => {
                const on = picked.includes(p);
                return (
                  <button
                    key={p}
                    type="button"
                    aria-pressed={on}
                    onClick={() => setPicked((cur) => (on ? cur.filter((x) => x !== p) : [...cur, p]))}
                    className={cn("h-11 rounded-full px-4 text-sm font-semibold transition-colors md:h-10", on ? "bg-ink text-on-dark" : "bg-subtle/70 hover:bg-subtle")}
                  >
                    {t(`bodyPart.${p}`)}
                  </button>
                );
              })}
            </div>
            {errors.parts && <p role="alert" className="mt-2 text-sm text-danger">{errors.parts}</p>}
          </fieldset>
          <Button type="submit" size="lg"><PlusIcon size={18} />{t("machines.add")}</Button>
        </form>
      </SectionCard>

      <ConfirmDialog
        open={removing !== null}
        onOpenChange={(open) => !open && setRemoving(null)}
        title={t("machines.removeTitle", { name: removing?.name ?? "" })}
        body={t("machines.removeBody")}
        confirmLabel={t("machines.removeConfirm")}
        onConfirm={() => removing && machineActions.remove(removing.id)}
      />
    </div>
  );
}
