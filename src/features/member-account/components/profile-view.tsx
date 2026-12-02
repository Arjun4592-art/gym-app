"use client";

import Link from "next/link";
import { Avatar } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import { LanguageSwitch } from "@/components/common/language-switch";
import { SectionCard } from "@/components/common/section-card";
import { ChevronRightIcon, KeyIcon, LogoutIcon, ScaleIcon, ShieldIcon, WalletIcon } from "@/components/icons";
import { useT } from "@/lib/i18n/locale-provider";
import type { MessageKey } from "@/lib/i18n/messages";
import type { MemberAccountData } from "../queries";

const links: { href: string; labelKey: MessageKey; icon: typeof WalletIcon }[] = [
  { href: "/member/membership", labelKey: "memberProfile.membership", icon: WalletIcon },
  { href: "/member/tools/bmi", labelKey: "memberProfile.bmi", icon: ScaleIcon },
  { href: "/member/profile/privacy", labelKey: "memberProfile.privacy", icon: ShieldIcon },
  { href: "/change-password", labelKey: "memberProfile.changePassword", icon: KeyIcon },
];

export function ProfileView({ data }: { data: MemberAccountData }) {
  const t = useT();
  const rows: [string, string][] = [
    [t("memberProfile.phone"), data.phone],
    [t("memberProfile.age"), t("memberProfile.ageValue", { age: data.age })],
    [t("memberProfile.goal"), t(`goal.${data.goal}`)],
    [t("memberProfile.trainer"), data.trainer ?? t("memberProfile.noTrainer")],
    [t("memberProfile.gym"), data.gymName],
  ];
  return (
    <div className="flex flex-col gap-6">
      <Card tone="dark" className="relative flex items-center gap-4 overflow-hidden p-6 md:p-8">
        <div aria-hidden="true" className="hero-glow pointer-events-none absolute -right-20 -top-24 size-[300px] rounded-full bg-primary/25 blur-[90px]" />
        <Avatar name={data.name} size="lg" className="relative" />
        <div className="relative min-w-0">
          <h1 className="truncate text-2xl font-bold md:text-3xl">{data.name}</h1>
          <p className="text-sm text-on-dark-muted">{data.planName}</p>
        </div>
      </Card>
      <SectionCard title={t("memberProfile.personal")} className="ring-1 ring-ink/[0.04]">
        <dl className="divide-y divide-subtle">
          {rows.map(([label, value]) => (
            <div key={label} className="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0">
              <dt className="text-sm text-muted">{label}</dt>
              <dd className="text-sm font-semibold">{value}</dd>
            </div>
          ))}
          <div className="flex items-center justify-between gap-4 pt-3">
            <dt className="text-sm text-muted">{t("memberProfile.language")}</dt>
            <dd><LanguageSwitch /></dd>
          </div>
        </dl>
      </SectionCard>
      <SectionCard title={t("memberProfile.shortcuts")} className="ring-1 ring-ink/[0.04]">
        <ul className="-my-2 divide-y divide-subtle">
          {links.map(({ href, labelKey, icon: Icon }) => (
            <li key={href}>
              <Link href={href} className="flex min-h-14 items-center gap-4 text-sm font-semibold">
                <span className="inline-flex size-10 items-center justify-center rounded-full bg-subtle/70"><Icon size={20} /></span>
                <span className="flex-1">{t(labelKey)}</span>
                <ChevronRightIcon size={18} className="text-muted" />
              </Link>
            </li>
          ))}
        </ul>
      </SectionCard>
      <p className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold">
        <Link href="/privacy-policy" className="underline underline-offset-4">{t("memberProfile.policy")}</Link>
        <Link href="/terms" className="underline underline-offset-4">{t("memberProfile.terms")}</Link>
      </p>
      <Link href="/login" className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-control border border-input bg-card text-base font-semibold transition-colors hover:bg-subtle/60">
        <LogoutIcon size={20} />{t("memberProfile.logout")}
      </Link>
    </div>
  );
}
