import { AppleIcon, ChartIcon, DumbbellIcon, HomeIcon, UserIcon } from "@/components/icons";
import type { MessageKey } from "@/lib/i18n/messages";

export type MemberNavItem = { href: string; labelKey: MessageKey; icon: typeof HomeIcon; match: string; exact?: boolean };

export const memberNav: MemberNavItem[] = [
  { href: "/member", labelKey: "memberNav.home", icon: HomeIcon, match: "/member", exact: true },
  { href: "/member/workout", labelKey: "memberNav.workout", icon: DumbbellIcon, match: "/member/workout" },
  { href: "/member/diet", labelKey: "memberNav.diet", icon: AppleIcon, match: "/member/diet" },
  { href: "/member/progress", labelKey: "memberNav.progress", icon: ChartIcon, match: "/member/progress" },
  { href: "/member/profile", labelKey: "memberNav.profile", icon: UserIcon, match: "/member/profile" },
];

export function isMemberActive(item: MemberNavItem, pathname: string) {
  return item.exact ? pathname === item.match : pathname === item.match || pathname.startsWith(`${item.match}/`);
}
