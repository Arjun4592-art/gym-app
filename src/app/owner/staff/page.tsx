import type { Metadata } from "next";
import { SAMPLE_TODAY } from "@/data/sample-db";
import { getStaffList, StaffList } from "@/features/staff";

export const metadata: Metadata = { title: "Staff" };

export default async function StaffPage() {
  return <StaffList staff={await getStaffList()} today={SAMPLE_TODAY} />;
}
