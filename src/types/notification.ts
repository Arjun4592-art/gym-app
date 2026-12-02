// Shared by the dashboard feature (which builds alerts) and the layout shell (which shows them).
export type NotificationAlert = {
  id: string;
  kind: "endsToday" | "endsTomorrow" | "feesDue" | "expiredAgo";
  name: string;
  href: string;
  amount?: number;
  days?: number;
};
