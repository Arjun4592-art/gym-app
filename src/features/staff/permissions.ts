import type { PermissionScope, StaffRole } from "@/types/gym";
import type { PermissionMap } from "./types";

/** The permission list from 06-content-and-roles.md, section A.3. */
export const permissionGroups = [
  { id: "members", keys: ["viewList", "viewProfile", "viewHealth", "add", "edit", "delete", "pause", "resetPassword", "dataRequests"] },
  { id: "fees", keys: ["viewPlans", "editPlans", "viewPayments", "recordPayment", "editPayment", "viewPending"] },
  { id: "attendance", keys: ["view", "mark", "editPast"] },
  { id: "workouts", keys: ["view", "create", "edit", "delete", "assign"] },
  { id: "exercises", keys: ["view", "add", "edit", "delete"] },
  { id: "diet", keys: ["view", "create", "edit", "delete", "assign"] },
  { id: "progress", keys: ["viewStats", "viewPhotos", "addEntries"] },
  { id: "announcements", keys: ["view", "create", "edit"] },
  { id: "reports", keys: ["income", "attendance", "export"] },
  { id: "staff", keys: ["view", "add", "edit", "remove", "permissions"] },
  { id: "activity", keys: ["view"] },
  { id: "settings", keys: ["view", "edit"] },
] as const;

export type PermissionGroupId = (typeof permissionGroups)[number]["id"];

export const permissionKey = (group: string, key: string) => `${group}.${key}`;
export const allPermissionKeys = permissionGroups.flatMap((g) => g.keys.map((k) => permissionKey(g.id, k)));

/** Items the spec calls sensitive: off by default for trainers and front desk. Shown with a lock. */
export const sensitiveKeys = new Set([
  "members.viewHealth",
  "members.delete",
  "fees.viewPayments",
  "fees.editPayment",
  "progress.viewPhotos",
  "reports.income",
  "staff.permissions",
  "settings.edit",
]);

export type AssignableRole = Exclude<StaffRole, "owner">;
export const assignableRoles: AssignableRole[] = ["manager", "trainer", "frontDesk"];

const managerOff = ["reports.income", "staff.permissions", "settings.view", "settings.edit", "activity.view"];

const trainerOn = [
  "members.viewList", "members.viewProfile", "members.viewHealth",
  "workouts.view", "workouts.create", "workouts.assign",
  "diet.view", "diet.create", "diet.assign",
  "exercises.view", "exercises.add",
  "progress.viewStats",
  "attendance.view", "attendance.mark",
  "announcements.view",
];

const frontDeskOn = [
  "members.viewList", "members.viewProfile", "members.add", "members.edit", "members.resetPassword",
  "fees.viewPlans", "fees.recordPayment", "fees.viewPending",
  "attendance.view", "attendance.mark",
  "workouts.view", "diet.view", "exercises.view",
  "announcements.view",
];

/** Starting toggles for a role: 06-content-and-roles.md, section A.5. The owner can change any of them. */
export function defaultPermissions(role: StaffRole): PermissionMap {
  const on = new Set(
    role === "owner" ? allPermissionKeys
    : role === "manager" ? allPermissionKeys.filter((k) => !managerOff.includes(k))
    : role === "trainer" ? trainerOn
    : frontDeskOn,
  );
  return Object.fromEntries(allPermissionKeys.map((k) => [k, on.has(k)]));
}

export const defaultScope = (role: StaffRole): PermissionScope => (role === "trainer" ? "assigned" : "all");
