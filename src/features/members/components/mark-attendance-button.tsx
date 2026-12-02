"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";
import { CheckIcon, DumbbellIcon } from "@/components/icons";
import { useT } from "@/lib/i18n/locale-provider";

export function MarkAttendanceButton({ name, disabled }: { name: string; disabled?: boolean }) {
  const t = useT();
  const [done, setDone] = useState(false);
  return (
    <Button
      variant="outline"
      className="border-on-dark-muted/40 bg-transparent text-on-dark hover:bg-ink-raised"
      disabled={disabled || done}
      onClick={() => {
        setDone(true);
        toast(t("attendance.done", { name }));
      }}
    >
      {done ? <CheckIcon size={18} /> : <DumbbellIcon size={18} />}
      {t("member.actions.markAttendance")}
    </Button>
  );
}
