import { getSampleStaff, members, staff } from "@/data/sample-db";
import type { StaffMember } from "@/types/gym";
import { defaultPermissions } from "./permissions";
import type { StaffProfile, StaffRow } from "./types";

const toRow = (s: StaffMember): StaffRow => ({
  id: s.id,
  name: s.name,
  phone: s.phone,
  email: s.email,
  role: s.role,
  active: s.active,
  lastActive: s.lastActive,
  assignedCount: s.role === "trainer" ? members.filter((m) => m.trainer === s.name).length : 0,
});

export async function getStaffList(): Promise<StaffRow[]> {
  return staff.map(toRow);
}

export async function getStaffProfile(id: string): Promise<StaffProfile | null> {
  const s = getSampleStaff(id);
  if (!s) return null;
  return { ...toRow(s), scope: s.scope, permissions: { ...defaultPermissions(s.role), ...s.overrides } };
}

export function getStaffIds() {
  return staff.map((s) => s.id);
}
