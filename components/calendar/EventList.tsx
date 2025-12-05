"use client";

import { CalendarEvent } from "@/lib/types/calendar";
import { formatDateTime } from "@/lib/utils/dateUtils";

interface EventListProps {
  events: CalendarEvent[];
  onSelect: (event: CalendarEvent) => void;
}

export function EventList({ events, onSelect }: EventListProps) {
  if (!events.length) {
    return (
      <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50 p-4 text-sm text-slate-500">
        No events scheduled yet.
      </div>
    );
  }

  const sorted = [...events].sort((a, b) => (a.start > b.start ? 1 : -1));

  return (
    <div className="flex flex-col gap-3">
      {sorted.map((event) => (
        <button
          key={event.id}
          onClick={() => onSelect(event)}
          className="flex w-full items-start gap-3 rounded-xl border border-slate-100 bg-white px-4 py-3 text-left shadow-soft transition hover:-translate-y-[1px] hover:shadow-card hover:border-primary-100"
        >
          <span
            className="mt-1 h-3 w-3 rounded-full"
            style={{ backgroundColor: event.color }}
          />
          <div className="flex-1">
            <p className="text-sm font-semibold text-slate-900">
              {event.title}
            </p>
            <p className="text-xs text-slate-600">
              {formatDateTime(event.start)} – {formatDateTime(event.end)}
            </p>
            {event.description && (
              <p className="mt-1 line-clamp-2 text-xs text-slate-500">
                {event.description}
              </p>
            )}
          </div>
        </button>
      ))}
    </div>
  );
}

