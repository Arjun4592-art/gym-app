import { ActivityIcon, AppleIcon, CalendarCheckIcon, ClockIcon, DumbbellIcon, FlameIcon, HomeIcon, MegaphoneIcon, ShieldIcon, SlidersIcon, StaffIcon, UsersIcon, WalletIcon } from "@/components/icons";
import type { MessageKey } from "@/lib/i18n/messages";

export type NavItem = {
  href: string;
  labelKey: MessageKey;
  icon: typeof HomeIcon;
  /** Route prefix that keeps this item active on nested pages. */
  match: string;
  exact?: boolean;
};

export type NavGroup = { labelKey: MessageKey; items: NavItem[] };

/** Sidebar sections. Daily work first, then programs, then gym-wide tools. */
export const ownerNavGroups: NavGroup[] = [
  {
    labelKey: "nav.manage",
    items: [
      { href: "/owner", labelKey: "nav.dashboard", icon: HomeIcon, match: "/owner", exact: true },
      { href: "/owner/members", labelKey: "nav.members", icon: UsersIcon, match: "/owner/members" },
      { href: "/owner/attendance", labelKey: "nav.attendance", icon: CalendarCheckIcon, match: "/owner/attendance" },
      { href: "/owner/machines", labelKey: "nav.machines", icon: ClockIcon, match: "/owner/machines" },
      { href: "/owner/membership-plans", labelKey: "nav.plans", icon: WalletIcon, match: "/owner/membership-plans" },
      { href: "/owner/staff", labelKey: "nav.staff", icon: StaffIcon, match: "/owner/staff" },
    ],
  },
  {
    labelKey: "nav.programs",
    items: [
      { href: "/owner/exercises", labelKey: "nav.exercises", icon: DumbbellIcon, match: "/owner/exercises" },
      { href: "/owner/workout-plans", labelKey: "nav.workouts", icon: FlameIcon, match: "/owner/workout-plans" },
      { href: "/owner/diet-plans", labelKey: "nav.diets", icon: AppleIcon, match: "/owner/diet-plans" },
    ],
  },
  {
    labelKey: "nav.gym",
    items: [
      { href: "/owner/announcements", labelKey: "nav.announcements", icon: MegaphoneIcon, match: "/owner/announcements" },
      { href: "/owner/data-requests", labelKey: "nav.requests", icon: ShieldIcon, match: "/owner/data-requests" },
      { href: "/owner/activity-log", labelKey: "nav.activity", icon: ActivityIcon, match: "/owner/activity-log" },
      { href: "/owner/settings", labelKey: "nav.settings", icon: SlidersIcon, match: "/owner/settings" },
    ],
  },
];

export const ownerNav: NavItem[] = ownerNavGroups.flatMap((g) => g.items);

export function isActive(item: NavItem, pathname: string) {
  return item.exact ? pathname === item.match : pathname === item.match || pathname.startsWith(`${item.match}/`);
}
