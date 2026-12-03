import type { Machine } from "@/types/content";

// Starter floor list for the sample gym. The owner edits this on the Machines page.
export const machines: Machine[] = [
  { id: "mc-treadmill", name: "Treadmill", count: 6, bodyParts: ["cardio"] },
  { id: "mc-bike", name: "Exercise bike", count: 3, bodyParts: ["cardio"] },
  { id: "mc-chest-press", name: "Chest press machine", count: 2, bodyParts: ["chest"] },
  { id: "mc-bench", name: "Flat and incline bench", count: 4, bodyParts: ["chest", "shoulders", "triceps"] },
  { id: "mc-lat", name: "Lat pulldown", count: 2, bodyParts: ["back", "biceps"] },
  { id: "mc-cable", name: "Cable station", count: 3, bodyParts: ["back", "triceps", "shoulders", "biceps", "fullBody"] },
  { id: "mc-leg-press", name: "Leg press", count: 2, bodyParts: ["legs"] },
  { id: "mc-squat", name: "Squat rack", count: 3, bodyParts: ["legs", "fullBody"] },
  { id: "mc-smith", name: "Smith machine", count: 1, bodyParts: ["legs", "chest", "shoulders"] },
  { id: "mc-ab", name: "Ab station", count: 2, bodyParts: ["core"] },
];
