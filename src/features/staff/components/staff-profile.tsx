"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { toast } from "@/components/ui/toast";
import { ReasonDialog } from "@/components/common/reason-dialog";
import { ResetPasswordButton } from "@/components/common/reset-password-button";
import { LockIcon, MailIcon, PhoneIcon, UsersIcon } from "@/components/icons";
import { formatShortDate } from "@/lib/format";
import { useT } from "@/lib/i18n/locale-provider";
import { ease } from "@/lib/motion";
import type { PermissionScope } from "@/types/gym";
import type { StaffProfile as Profile } from "../types";
import { PermissionEditor } from "./permission-editor";
import { RoleBadge } from "./role-badge";
import { ScopeSwitch } from "./scope-switch";

/** Staff profile: contact details, scope and toggles. Changes show a save bar, and deactivation asks for a reason. */
export function StaffProfile({ profile, today }: { profile: Profile; today: string }) {
  const t = useT();
  const isOwner = profile.role === "owner";
  const [permissions, setPermissions] = useState(profile.permissions);
  const [scope, setScope] = useState<PermissionScope>(profile.scope);
  const [saved, setSaved] = useState({ permissions: profile.permissions, scope: profile.scope });
  const [active, setActive] = useState(profile.active);
  const [deactivating, setDeactivating] = useState(false);

  const dirty = scope !== saved.scope || JSON.stringify(permissions) !== JSON.stringify(saved.permissions);

  return (
    <div className="flex flex-col gap-6">
      <Card tone="dark" className="rise relative flex flex-col gap-6 overflow-hidden p-6 md:flex-row md:items-center md:justify-between md:p-8">
        <div aria-hidden="true" className="hero-glow pointer-events-none absolute -right-20 -top-24 size-[320px] rounded-full bg-primary/20 blur-[80px]" />
        <div className="relative flex items-center gap-4 md:gap-5">
          <Avatar name={profile.name} size="xl" className="shrink-0" />
          <div className="min-w-0">
            <h1 className="text-2xl font-bold leading-tight tracking-tight md:text-[32px]">{profile.name}</h1>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <RoleBadge role={profile.role} />
              <span className="text-xs text-on-dark-muted">{!active ? t("staff.deactivated") : profile.lastActive === today ? t("staff.activeToday") : t("staff.lastActive", { date: formatShortDate(profile.lastActive) })}</span>
            </div>
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-on-dark-muted">
              <span className="flex items-center gap-2"><PhoneIcon size={15} />{profile.phone}</span>
              <span className="flex items-center gap-2"><MailIcon size={15} />{profile.email}</span>
              {profile.role === "trainer" && <span className="flex items-center gap-2"><UsersIcon size={15} />{t("staff.assigned", { count: profile.assignedCount })}</span>}
            </div>
          </div>
        </div>
        {!isOwner && (
          <div className="relative flex flex-wrap gap-3">
            <ResetPasswordButton name={profile.name} onDark />
          <Button
            variant="outline"
            className="relative border-on-dark-muted/40 bg-transparent text-on-dark hover:bg-ink-raised"
            onClick={() => (active ? setDeactivating(true) : (setActive(true), toast(t("staffProfile.reactivated"))))}
          >
            {active ? t("staffProfile.deactivate") : t("staffProfile.reactivate")}
          </Button>
          </div>
        )}
      </Card>

      {isOwner && (
        <p className="rise flex items-start gap-3 rounded-panel bg-primary/20 p-4 text-sm font-medium" style={{ "--i": 1 } as React.CSSProperties}>
          <LockIcon size={18} className="mt-0.5 shrink-0" />
          {t("staffProfile.ownerLocked")}
        </p>
      )}

      <section className="flex flex-col gap-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold md:text-[22px]">{t("staffForm.access")}</h2>
            <p className="text-sm text-muted">{t("staffProfile.accessHint")}</p>
          </div>
          <ScopeSwitch value={scope} onChange={setScope} disabled={isOwner} />
        </div>
        <PermissionEditor value={permissions} onChange={setPermissions} disabled={isOwner || !active} />
      </section>

      <AnimatePresence>
        {dirty && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            transition={{ duration: 0.3, ease: ease.out }}
            className="on-dark fixed inset-x-4 bottom-4 z-40 mx-auto flex max-w-xl items-center justify-between gap-3 rounded-full bg-ink p-2 pl-6 text-on-dark shadow-float ring-1 ring-on-dark/10 lg:left-[calc(var(--shell-pad,108px)+2rem)]"
          >
            <p className="text-sm font-semibold">{t("staffProfile.unsaved")}</p>
            <div className="flex gap-2">
              <Button variant="ghost" size="pill" className="text-on-dark hover:bg-ink-raised" onClick={() => (setPermissions(saved.permissions), setScope(saved.scope))}>{t("staffProfile.discard")}</Button>
              <Button size="pill" onClick={() => { setSaved({ permissions, scope }); toast(t("staffProfile.saved")); }}>{t("common.save")}</Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <ReasonDialog
        open={deactivating}
        onOpenChange={setDeactivating}
        title={t("staffProfile.deactivateTitle", { name: profile.name })}
        description={t("staffProfile.deactivateNote")}
        reasonLabel={t("staffProfile.deactivateReason")}
        requiredMessage={t("staffProfile.reasonRequired")}
        confirmLabel={t("staffProfile.deactivate")}
        onConfirm={() => { setActive(false); toast(t("staffProfile.deactivated")); }}
      />
    </div>
  );
}
