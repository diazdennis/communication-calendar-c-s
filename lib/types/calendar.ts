export type EventColor =
  | "#0d86f0"
  | "#22c55e"
  | "#f97316"
  | "#eab308"
  | "#a855f7"
  | "#ec4899"
  | "#ef4444"
  | "#14b8a6";

export interface CalendarEvent {
  id: string;
  title: string;
  start: string; // ISO string for serialization
  end: string; // ISO string for serialization
  color: EventColor;
  description?: string;
  createdBy?: string;
  createdAt: string;
  updatedAt: string;
}

export const DEFAULT_EVENT_COLORS: EventColor[] = [
  "#0d86f0",
  "#22c55e",
  "#f97316",
  "#eab308",
  "#a855f7",
  "#ec4899",
  "#ef4444",
  "#14b8a6",
];

