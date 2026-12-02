import type { PaymentMode } from "@/types/gym";

export type PaymentItem = {
  id: string;
  receipt: string;
  amount: number;
  mode: PaymentMode;
  date: string;
  voidReason?: string;
};
