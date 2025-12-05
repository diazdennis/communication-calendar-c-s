"use client";

import { Communication } from "@/lib/types/communication";
import { formatDate } from "@/lib/utils/dateUtils";

interface CommunicationCardProps {
  item: Communication;
  onEdit: (item: Communication) => void;
  onDelete: (id: string) => void;
}

export function CommunicationCard({
  item,
  onEdit,
  onDelete,
}: CommunicationCardProps) {
  return (
    <div className="flex flex-col gap-2 rounded-2xl border border-slate-100 bg-white/95 p-4 shadow-card ring-1 ring-slate-100 backdrop-blur transition hover:-translate-y-0.5 hover:shadow-card">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold text-slate-900">
            {item.patientName}
          </p>
          <p className="text-xs text-slate-500">
            {formatDate(item.date)} · {item.schoolYear}
          </p>
        </div>
        <span className="rounded-full bg-primary-50 px-3 py-1 text-xs font-medium text-primary-700">
          {item.referralType}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-2 text-xs text-slate-600 sm:grid-cols-2">
        <p>
          <span className="font-medium text-slate-800">Language:</span>{" "}
          {item.language || "—"}
        </p>
        <p>
          <span className="font-medium text-slate-800">Current Dentist:</span>{" "}
          {item.currentDentist || "—"}
        </p>
        <p>
          <span className="font-medium text-slate-800">Called:</span>{" "}
          {item.dateCalled ? formatDate(item.dateCalled) : "—"}
        </p>
        <p>
          <span className="font-medium text-slate-800">Emailed:</span>{" "}
          {item.dateEmailed ? formatDate(item.dateEmailed) : "—"}
        </p>
      </div>

      {item.notes && (
        <p className="rounded-lg bg-slate-50 p-2 text-xs text-slate-700">
          {item.notes}
        </p>
      )}

      <div className="mt-2 flex gap-2">
        <button
          onClick={() => onEdit(item)}
          className="flex-1 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 transition hover:-translate-y-[1px] hover:bg-slate-50"
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(item.id)}
          className="flex-1 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm font-semibold text-red-600 transition hover:-translate-y-[1px] hover:border-red-300 hover:bg-red-100"
        >
          Delete
        </button>
      </div>
    </div>
  );
}

