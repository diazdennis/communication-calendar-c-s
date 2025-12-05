import { nanoid } from "nanoid";
import { CalendarEvent, DEFAULT_EVENT_COLORS } from "@/lib/types/calendar";
import { Communication, ReferralType } from "@/lib/types/communication";
import { addDays, addHours, formatISO } from "date-fns";

const today = new Date();

const pickColor = (index: number) =>
  DEFAULT_EVENT_COLORS[index % DEFAULT_EVENT_COLORS.length];

export const mockCalendarEvents = (): CalendarEvent[] => {
  const startOfDay = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate(),
    9,
    0,
    0
  );

  const items: { title: string; offsetHours: number; durationHours: number }[] =
    [
      { title: "School clinic - cleanings", offsetHours: 0, durationHours: 2 },
      { title: "Parent meeting", offsetHours: 3, durationHours: 1 },
      { title: "Sealant appointments", offsetHours: 5, durationHours: 2 },
    ];

  return items.map((item, idx) => {
    const start = addHours(startOfDay, item.offsetHours);
    const end = addHours(start, item.durationHours);
    return {
      id: nanoid(),
      title: item.title,
      start: formatISO(start),
      end: formatISO(end),
      color: pickColor(idx),
      description: "Auto-generated sample event",
      createdAt: formatISO(today),
      updatedAt: formatISO(today),
    };
  });
};

const referralTypes: ReferralType[] = ["TU0", "TU1", "TU2", "TU3"];

export const mockCommunications = (): Communication[] => {
  return Array.from({ length: 3 }).map((_, idx) => {
    const date = addDays(today, -idx);
    const called = idx % 2 === 0 ? addDays(date, 1) : undefined;
    return {
      id: nanoid(),
      date: formatISO(date),
      patientName: `Sample Patient ${idx + 1}`,
      schoolYear: "2024-2025",
      currentDentist: idx % 2 === 0 ? "Dr. Smith" : undefined,
      language: idx % 2 === 0 ? "English" : "Spanish",
      dateCalled: called ? formatISO(called) : undefined,
      dateEmailed: undefined,
      referralType: referralTypes[idx % referralTypes.length],
      notes: "Mock record generated for demonstration.",
      createdBy: "System",
      createdAt: formatISO(today),
      updatedAt: formatISO(today),
    };
  });
};

