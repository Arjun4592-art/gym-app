import type { PermissionScope, StaffRole } from "@/types/gym";

export type PermissionMap = Record<string, boolean>;

export type StaffRow = {
  id: string;
  name: string;
  phone: string;
  email: string;
  role: StaffRole;
  active: boolean;
  lastActive: string;
  assignedCount: number;
};

export type StaffProfile = StaffRow & {
  scope: PermissionScope;
  permissions: PermissionMap;
};
