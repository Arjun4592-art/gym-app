import type { Metadata } from "next";
import { getDataRequests, RequestList } from "@/features/data-requests";

export const metadata: Metadata = { title: "Data requests" };

export default async function DataRequestsPage() {
  return <RequestList initial={await getDataRequests()} />;
}
