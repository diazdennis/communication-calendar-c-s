"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { nanoid } from "nanoid";
import { format, formatISO, isBefore, parseISO } from "date-fns";
import { CalendarEvent, EventColor } from "@/lib/types/calendar";
import { ColorPicker } from "@/components/calendar/ColorPicker";

type EventForm = {
  title: string;
  start: string;
  end: string;
  description?: string;
  color: EventColor;
};

interface EventModalProps {
  open: boolean;
  initialStart?: string;
  initialEnd?: string;
  event?: CalendarEvent;
  onClose: () => void;
  onSave: (event: CalendarEvent) => void;
  onDelete?: (id: string) => void;
}

export function EventModal({
  open,
  event,
  initialStart,
  initialEnd,
  onClose,
  onSave,
  onDelete,
}: EventModalProps) {
  const {
    register,
    handleSubmit,
    watch,
    reset,
    setValue,
    formState: { errors },
  } = useForm<EventForm>({
    defaultValues: {
      title: event?.title ?? "",
      start: toInputValue(event?.start ?? initialStart),
      end: toInputValue(event?.end ?? initialEnd),
      description: event?.description ?? "",
      color: event?.color ?? "#0d86f0",
    },
  });

  function toInputValue(value?: string) {
    if (!value) return "";
    return format(parseISO(value), "yyyy-MM-dd'T'HH:mm");
  }

  useEffect(() => {
    reset({
      title: event?.title ?? "",
      start: toInputValue(event?.start ?? initialStart),
      end: toInputValue(event?.end ?? initialEnd),
      description: event?.description ?? "",
      color: event?.color ?? "#0d86f0",
    });
  }, [event, initialStart, initialEnd, reset]);

  if (!open) return null;

  const submit = (data: EventForm) => {
    const now = formatISO(new Date());
    const startDate = new Date(data.start).toISOString();
    const endDate = new Date(data.end).toISOString();

    if (isBefore(parseISO(endDate), parseISO(startDate))) {
      setValue("end", data.start);
      return;
    }

    const payload: CalendarEvent = {
      id: event?.id ?? nanoid(),
      title: data.title,
      start: startDate,
      end: endDate,
      color: data.color,
      description: data.description,
      createdBy: event?.createdBy,
      createdAt: event?.createdAt ?? now,
      updatedAt: now,
    };
    onSave(payload);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-40 flex items-end bg-black/40 backdrop-blur-sm transition md:items-center">
      <div
        className="absolute inset-0"
        onClick={onClose}
        aria-label="Close modal"
      />
      <div className="relative z-10 w-full animate-[slideUp_180ms_ease] rounded-t-2xl bg-white p-4 shadow-card md:m-auto md:w-[520px] md:rounded-2xl md:p-6 md:animate-[fadeIn_160ms_ease]">
        <div className="mb-4 flex items-start justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              {event ? "Edit Event" : "Add Event"}
            </h2>
            <p className="text-sm text-slate-500">
              Enter details and pick a color to organize appointments.
            </p>
          </div>
          <button
            className="rounded-full p-2 text-slate-500 hover:bg-slate-100"
            onClick={onClose}
            aria-label="Close"
          >
            X
          </button>
        </div>

        <form className="space-y-4" onSubmit={handleSubmit(submit)}>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Title</label>
            <input
              type="text"
              {...register("title", { required: "Title is required" })}
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-200"
              placeholder="Event title"
            />
            {errors.title && (
              <p className="text-xs text-red-500">{errors.title.message}</p>
            )}
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">
                Start
              </label>
              <input
                type="datetime-local"
                {...register("start", { required: "Start date/time is required" })}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-200"
              />
              {errors.start && (
                <p className="text-xs text-red-500">{errors.start.message}</p>
              )}
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">End</label>
              <input
                type="datetime-local"
                {...register("end", { required: "End date/time is required" })}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-200"
              />
              {errors.end && (
                <p className="text-xs text-red-500">{errors.end.message}</p>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">
              Description
            </label>
            <textarea
              {...register("description")}
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-200"
              rows={3}
              placeholder="Add notes"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">
              Event color
            </label>
            <ColorPicker
              value={watch("color")}
              onChange={(selectedColor) => {
                setValue("color", selectedColor);
              }}
            />
          </div>

          <div className="flex flex-col gap-3 pt-2 md:flex-row md:items-center md:justify-between">
            {event && onDelete ? (
              <button
                type="button"
                onClick={() => {
                  onDelete(event.id);
                  onClose();
                }}
                className="w-full rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-sm font-medium text-red-600 transition hover:border-red-300 hover:bg-red-100 md:w-auto"
              >
                Delete
              </button>
            ) : (
              <span className="text-xs text-slate-500">
                Colors help visually group appointment types.
              </span>
            )}
            <div className="flex w-full gap-2 md:w-auto">
              <button
                type="button"
                onClick={onClose}
                className="w-1/2 rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 transition hover:-translate-y-[1px] hover:bg-slate-50 md:w-auto"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="w-1/2 rounded-lg border p-2 border-primary-200 bg-primary-500 px-3.5 py-2.5 text-sm font-semibold text-white shadow-card transition hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-300 md:w-auto"
              >
                Save
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

