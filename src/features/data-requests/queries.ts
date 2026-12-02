import { dataRequests } from "@/data/sample-gym-extras";
import type { DataRequest } from "@/types/content";

export async function getDataRequests(): Promise<DataRequest[]> {
  return dataRequests;
}
