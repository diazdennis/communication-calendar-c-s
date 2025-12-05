import { CalendarEvent } from "@/lib/types/calendar";
import { Communication } from "@/lib/types/communication";

const EVENT_KEY = "calendar_events";
const COMMUNICATION_KEY = "communications";

const memoryStore: Record<string, string> = {};

const getStorage = () => {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage;
  } catch {
    return null;
  }
};

const read = (key: string) => {
  const storage = getStorage();
  if (storage) {
    return storage.getItem(key);
  }
  return memoryStore[key] ?? null;
};

const write = (key: string, value: string) => {
  const storage = getStorage();
  if (storage) {
    storage.setItem(key, value);
  } else {
    memoryStore[key] = value;
  }
};

export const loadEvents = (): CalendarEvent[] => {
  const raw = read(EVENT_KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw) as CalendarEvent[];
  } catch {
    return [];
  }
};

export const saveEvents = (events: CalendarEvent[]) => {
  write(EVENT_KEY, JSON.stringify(events));
};

export const loadCommunications = (): Communication[] => {
  const raw = read(COMMUNICATION_KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw) as Communication[];
  } catch {
    return [];
  }
};

export const saveCommunications = (items: Communication[]) => {
  write(COMMUNICATION_KEY, JSON.stringify(items));
};

