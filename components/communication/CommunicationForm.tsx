"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { nanoid } from "nanoid";
import {
  Communication,
  ReferralType,
} from "@/lib/types/communication";
import { formatISO } from "date-fns";

type FormValues = {
  date: string;
  patientName: string;
  schoolYear: string;
  currentDentist?: string;
  language: string;
  dateCalled?: string;
  dateEmailed?: string;
  referralType: ReferralType;
  notes?: string;
  createdBy: string;
};

interface CommunicationFormProps {
  onSubmit: (item: Communication) => void;
  selected?: Communication | null;
  onResetSelection: () => void;
}

export function CommunicationForm({
  onSubmit,
  selected,
  onResetSelection,
}: CommunicationFormProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    defaultValues: {
      date: "",
      patientName: "",
      schoolYear: "",
      currentDentist: "",
      language: "English",
      dateCalled: "",
      dateEmailed: "",
      referralType: "TU0",
      notes: "",
      createdBy: "",
    },
  });

  useEffect(() => {
    if (selected) {
      reset({
        date: selected.date,
        patientName: selected.patientName,
        schoolYear: selected.schoolYear,
        currentDentist: selected.currentDentist,
        language: selected.language,
        dateCalled: selected.dateCalled,
        dateEmailed: selected.dateEmailed,
        referralType: selected.referralType,
        notes: selected.notes,
        createdBy: selected.createdBy,
      });
    } else {
      reset({
        date: "",
        patientName: "",
        schoolYear: "",
        currentDentist: "",
        language: "English",
        dateCalled: "",
        dateEmailed: "",
        referralType: "TU0",
        notes: "",
        createdBy: "",
      });
    }
  }, [selected, reset]);

  const submit = (data: FormValues) => {
    const now = formatISO(new Date());
    const payload: Communication = {
      id: selected?.id ?? nanoid(),
      ...data,
      dateCalled: data.dateCalled || undefined,
      dateEmailed: data.dateEmailed || undefined,
      notes: data.notes || undefined,
      createdAt: selected?.createdAt ?? now,
      updatedAt: now,
    };
    onSubmit(payload);
    onResetSelection();
    reset();
  };

  return (
    <form
      onSubmit={handleSubmit(submit)}
      className="flex flex-col gap-4 rounded-2xl border border-slate-100 bg-white/95 p-4 shadow-card ring-1 ring-slate-100 backdrop-blur"
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-wide text-slate-500">
            Communication
          </p>
          <h2 className="text-lg font-semibold text-slate-900">
            {selected ? "Edit record" : "New record"}
          </h2>
        </div>
        {selected && (
          <button
            type="button"
            onClick={() => onResetSelection()}
            className="text-sm font-medium text-primary-600 hover:text-primary-700"
          >
            Clear
          </button>
        )}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700">Date *</label>
          <input
            type="date"
            {...register("date", { required: "Date is required" })}
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-200"
          />
          {errors.date && (
            <p className="text-xs text-red-500">{errors.date.message}</p>
          )}
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700">
            Patient Name *
          </label>
          <input
            type="text"
            {...register("patientName", { required: "Patient name is required" })}
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-200"
            placeholder="Full name"
          />
          {errors.patientName && (
            <p className="text-xs text-red-500">{errors.patientName.message}</p>
          )}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700">
            School Year *
          </label>
          <select
            {...register("schoolYear", { required: "School year is required" })}
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-200"
          >
            <option value="">Select</option>
            <option value="2024-2025">2024-2025</option>
            <option value="2025-2026">2025-2026</option>
          </select>
          {errors.schoolYear && (
            <p className="text-xs text-red-500">{errors.schoolYear.message}</p>
          )}
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700">
            Current Dentist
          </label>
          <input
            type="text"
            {...register("currentDentist")}
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-200"
            placeholder="Current dentist"
          />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700">
            Language *
          </label>
          <select
            {...register("language", { required: "Language is required" })}
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-200"
          >
            <option value="English">English</option>
            <option value="Spanish">Spanish</option>
            <option value="Other">Other</option>
          </select>
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700">
            Date Called
          </label>
          <input
            type="date"
            {...register("dateCalled")}
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-200"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700">
            Date Emailed
          </label>
          <input
            type="date"
            {...register("dateEmailed")}
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-200"
          />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <div className="space-y-2 md:col-span-2">
          <label className="text-sm font-medium text-slate-700">
            Notes
          </label>
          <textarea
            {...register("notes")}
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-200"
            rows={3}
            placeholder="Notes about the interaction"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-700">
            Referral Type *
          </label>
          <select
            {...register("referralType", {
              required: "Referral type is required",
            })}
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-200"
          >
            <option value="TU0">TU0</option>
            <option value="TU1">TU1</option>
            <option value="TU2">TU2</option>
            <option value="TU3">TU3</option>
          </select>
          {errors.referralType && (
            <p className="text-xs text-red-500">
              {errors.referralType.message}
            </p>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-slate-700">
          Created By *
        </label>
        <input
          type="text"
          {...register("createdBy", { required: "Created By is required" })}
          className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-200"
          placeholder="Your name"
        />
        {errors.createdBy && (
          <p className="text-xs text-red-500">{errors.createdBy.message}</p>
        )}
      </div>

      <div className="flex flex-col gap-3 pt-2 md:flex-row md:items-center md:justify-between">
        <p className="text-xs text-slate-500">
          * Required fields. Mobile-friendly stacked layout for quick entry.
        </p>
        <div className="flex w-full gap-2 md:w-auto">
          <button
            type="button"
            onClick={() => {
              reset();
              onResetSelection();
            }}
            className="w-1/2 rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 md:w-auto"
          >
            Reset
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-1/2 rounded-lg bg-primary-500 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-primary-600 disabled:opacity-60 md:w-auto"
          >
            {selected ? "Update" : "Save"}
          </button>
        </div>
      </div>
    </form>
  );
}

