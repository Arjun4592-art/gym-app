"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";
import { EmptyState } from "@/components/common/empty-state";
import { FilterBar } from "@/components/common/filter-bar";
import { PageHeader } from "@/components/common/page-header";
import { DumbbellIcon, PlusIcon } from "@/components/icons";
import { bodyParts } from "@/data/sample-exercises";
import { useT } from "@/lib/i18n/locale-provider";
import { exerciseActions, useExercises } from "@/lib/stores/exercises";
import type { BodyPart } from "@/types/content";
import { ExerciseCard } from "./exercise-card";
import { ExerciseDetail } from "./exercise-detail";
import { ExerciseForm } from "./exercise-form";

type Filter = "all" | BodyPart;

export function ExerciseLibrary() {
  const t = useT();
  const items = useExercises();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const [openId, setOpenId] = useState<string | null>(null);
  const [adding, setAdding] = useState(false);

  const filters = useMemo(
    () => [
      { value: "all" as Filter, label: t("exercises.all"), count: items.length },
      ...bodyParts.map((b) => ({ value: b as Filter, label: t(`bodyPart.${b}`), count: items.filter((e) => e.bodyPart === b).length })),
    ],
    [items, t],
  );
  const visible = items.filter((e) => (filter === "all" || e.bodyPart === filter) && e.name.toLowerCase().includes(query.trim().toLowerCase()));
  const open = items.find((e) => e.id === openId) ?? null;

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title={t("exercises.title")}
        subtitle={t("exercises.subtitle", { count: items.length })}
        actions={<Button onClick={() => setAdding(true)}><PlusIcon size={18} />{t("exercises.add")}</Button>}
      />
      <FilterBar
        query={query}
        onQueryChange={setQuery}
        searchLabel={t("exercises.search")}
        searchPlaceholder={t("exercises.searchPlaceholder")}
        filterLabel={t("exercises.filterLabel")}
        filters={filters}
        active={filter}
        onFilterChange={setFilter}
      />
      {visible.length === 0 ? (
        <EmptyState icon={<DumbbellIcon size={32} />} title={t("exercises.empty")} />
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 md:gap-6 xl:grid-cols-4">
          {visible.map((e, i) => <li key={e.id}><ExerciseCard exercise={e} index={i} onOpen={() => setOpenId(e.id)} /></li>)}
        </ul>
      )}
      <ExerciseDetail
        exercise={open}
        onClose={() => setOpenId(null)}
        onReview={(id) => {
          exerciseActions.markReviewed(id);
          toast(t("exercises.markedReviewed"));
        }}
      />
      <ExerciseForm
        open={adding}
        onOpenChange={setAdding}
        onSave={(ex) => {
          exerciseActions.add(ex);
          toast(t("exercises.added"));
        }}
      />
    </div>
  );
}
