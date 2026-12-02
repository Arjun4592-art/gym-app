// Sample owner and gym. Replace with the signed-in session once Supabase auth is connected.
export const sampleOwner = {
  name: "Rohit Mehra",
  firstName: "Rohit",
  gymName: "Iron Temple Gym",
};
export type OwnerContext = typeof sampleOwner;

/** The month the sample attendance data covers, and which day counts as today. */
export const sampleCalendar = { monthStart: "2026-11-01", daysInMonth: 30, today: 28 };
export type CalendarConfig = typeof sampleCalendar;
