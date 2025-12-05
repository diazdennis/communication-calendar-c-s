"use client";

import { useEffect, useMemo, useState } from "react";
import FullCalendar from "@fullcalendar/react";
import {
  DateSelectArg,
  EventClickArg,
  EventDropArg,
  EventInput,
} from "@fullcalendar/core";
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin from "@fullcalendar/interaction";
import timeGridPlugin from "@fullcalendar/timegrid";
import listPlugin from "@fullcalendar/list";
import "@/app/fullcalendar.css";

import { CalendarEvent } from "@/lib/types/calendar";
import { EventModal } from "@/components/calendar/EventModal";
import { EventList } from "@/components/calendar/EventList";
import { loadEvents, saveEvents } from "@/lib/data/storage";
import { mockCalendarEvents } from "@/lib/data/mockData";

const MOBILE_BREAKPOINT = 768;

export function CalendarView() {
  const [events, setEvents] = useState<CalendarEvent[]>(() => {
    const data = loadEvents();
    if (data.length) return data;
    const seeded = mockCalendarEvents();
    saveEvents(seeded);
    return seeded;
  });
  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | undefined>(
    undefined
  );
  const [selection, setSelection] = useState<{
    start?: string;
    end?: string;
  }>({});
  const [modalOpen, setModalOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const stored = loadEvents();
    if (!stored.length && events.length) {
      saveEvents(events);
    }
  }, [events]);

  const calendarEvents: EventInput[] = useMemo(
    () =>
      events.map((event) => ({
        id: event.id,
        title: event.title,
        start: event.start,
        end: event.end,
        backgroundColor: event.color,
        borderColor: event.color,
      })),
    [events]
  );

  const handleSelect = (arg: DateSelectArg) => {
    setSelection({
      start: arg.startStr,
      end: arg.endStr,
    });
    setSelectedEvent(undefined);
    setModalOpen(true);
  };

  const handleEventClick = (click: EventClickArg) => {
    const found = events.find((e) => e.id === click.event.id);
    if (found) {
      setSelectedEvent(found);
      setModalOpen(true);
    }
  };

  const handleEventDrop = (drop: EventDropArg) => {
    const updated = events.map((evt) =>
      evt.id === drop.event.id
        ? {
            ...evt,
            start: drop.event.start?.toISOString() ?? evt.start,
            end: drop.event.end?.toISOString() ?? evt.end,
            updatedAt: new Date().toISOString(),
          }
        : evt
    );
    setEvents(updated);
    saveEvents(updated);
  };

  const handleSave = (event: CalendarEvent) => {
    setEvents((prev) => {
      const exists = prev.find((e) => e.id === event.id);
      const next = exists
        ? prev.map((e) => (e.id === event.id ? event : e))
        : [...prev, event];
      saveEvents(next);
      return next;
    });
  };

  const handleDelete = (id: string) => {
    setEvents((prev) => {
      const next = prev.filter((e) => e.id !== id);
      saveEvents(next);
      return next;
    });
  };

  return (
    <div className="grid gap-4 lg:grid-cols-[2fr,1fr]">
      <div className="rounded-2xl border border-slate-100 bg-white/95 p-3 shadow-card ring-1 ring-slate-100 backdrop-blur md:p-4">
        <FullCalendar
          plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin, listPlugin]}
          initialView={isMobile ? "dayGridMonth" : "timeGridWeek"}
          headerToolbar={{
            start: "title",
            center: "",
            end: isMobile
              ? "today prev,next"
              : "today dayGridMonth,timeGridWeek,timeGridDay prev,next",
          }}
          height="auto"
          selectable
          selectMirror
          editable={!isMobile}
          droppable={!isMobile}
          events={calendarEvents}
          select={handleSelect}
          eventClick={handleEventClick}
          eventDrop={handleEventDrop}
          slotMinTime="07:00:00"
          slotMaxTime="19:00:00"
          displayEventTime
          dayMaxEvents
          views={{
            dayGridMonth: {
              titleFormat: { year: "numeric", month: "long" },
            },
          }}
        />
      </div>

      <div className="space-y-3 rounded-2xl border border-slate-100 bg-white/95 p-4 shadow-card ring-1 ring-slate-100 backdrop-blur">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-wide text-slate-500">
              Events
            </p>
            <p className="text-lg font-semibold text-slate-900">
              Quick list
            </p>
          </div>
          <button
            className="shrink-0 min-w-[110px] rounded-lg border border-primary-200 bg-primary-500 px-4 py-2.5 text-sm font-semibold text-white shadow-card transition hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-300"
            onClick={() => {
              setSelectedEvent(undefined);
              setSelection({});
              setModalOpen(true);
            }}
          >
            + Add
          </button>
        </div>
        <EventList events={events} onSelect={(e) => {
          setSelectedEvent(e);
          setModalOpen(true);
        }} />
      </div>

      <EventModal
        open={modalOpen}
        event={selectedEvent}
        initialStart={selection.start}
        initialEnd={selection.end}
        onClose={() => setModalOpen(false)}
        onSave={handleSave}
        onDelete={handleDelete}
      />
    </div>
  );
}

