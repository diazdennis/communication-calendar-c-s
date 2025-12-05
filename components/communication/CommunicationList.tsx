"use client";

import { useMemo, useState } from "react";
import { Communication } from "@/lib/types/communication";
import { formatDate } from "@/lib/utils/dateUtils";
import { CommunicationCard } from "@/components/communication/CommunicationCard";

interface CommunicationListProps {
  items: Communication[];
  onEdit: (item: Communication) => void;
  onDelete: (id: string) => void;
}

export function CommunicationList({
  items,
  onEdit,
  onDelete,
}: CommunicationListProps) {
  const [search, setSearch] = useState("");
  const [schoolYear, setSchoolYear] = useState("");
  const [referral, setReferral] = useState("");

  const filtered = useMemo(() => {
    return items
      .filter((item) =>
        item.patientName.toLowerCase().includes(search.toLowerCase())
      )
      .filter((item) => (schoolYear ? item.schoolYear === schoolYear : true))
      .filter((item) => (referral ? item.referralType === referral : true))
      .sort((a, b) => (a.date < b.date ? 1 : -1));
  }, [items, referral, schoolYear, search]);

  return (
    <div className="space-y-3">
      <div className="flex flex-col gap-3 rounded-2xl border border-slate-100 bg-white/95 p-4 shadow-card ring-1 ring-slate-100 backdrop-blur md:flex-row md:items-end md:justify-between">
        <div className="w-full md:max-w-xs">
          <label className="text-sm font-medium text-slate-700">
            Search patient
          </label>
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name"
            className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-200"
          />
        </div>
        <div className="grid w-full grid-cols-2 gap-3 md:max-w-md">
          <div>
            <label className="text-sm font-medium text-slate-700">
              School year
            </label>
            <select
              value={schoolYear}
              onChange={(e) => setSchoolYear(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-200"
            >
              <option value="">All</option>
              <option value="2024-2025">2024-2025</option>
              <option value="2025-2026">2025-2026</option>
            </select>
          </div>
          <div>
            <label className="text-sm font-medium text-slate-700">
              Referral type
            </label>
            <select
              value={referral}
              onChange={(e) => setReferral(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-200"
            >
              <option value="">All</option>
              <option value="TU0">TU0</option>
              <option value="TU1">TU1</option>
              <option value="TU2">TU2</option>
              <option value="TU3">TU3</option>
            </select>
          </div>
        </div>
      </div>

      {/* Mobile card layout */}
      <div className="grid gap-3 md:hidden">
        {filtered.length === 0 && (
          <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50 p-4 text-sm text-slate-500">
            No records found.
          </div>
        )}
        {filtered.map((item) => (
          <CommunicationCard
            key={item.id}
            item={item}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </div>

      {/* Desktop table */}
      <div className="hidden overflow-hidden rounded-2xl border border-slate-100 bg-white/95 shadow-card ring-1 ring-slate-100 backdrop-blur md:block">
        <table className="min-w-full divide-y divide-slate-100 text-sm">
          <thead className="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-600">
            <tr>
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3">Patient</th>
              <th className="px-4 py-3">School Year</th>
              <th className="px-4 py-3">Referral</th>
              <th className="px-4 py-3">Language</th>
              <th className="px-4 py-3">Called</th>
              <th className="px-4 py-3">Emailed</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.length === 0 && (
              <tr>
                <td colSpan={8} className="px-4 py-6 text-center text-slate-500">
                  No records found.
                </td>
              </tr>
            )}
            {filtered.map((item) => (
              <tr key={item.id} className="hover:bg-slate-50">
                <td className="px-4 py-3 text-slate-800">
                  {formatDate(item.date)}
                </td>
                <td className="px-4 py-3">
                  <div className="flex flex-col">
                    <span className="font-medium text-slate-900">
                      {item.patientName}
                    </span>
                    <span className="text-xs text-slate-500">
                      {item.currentDentist || "No dentist listed"}
                    </span>
                  </div>
                </td>
                <td className="px-4 py-3 text-slate-800">{item.schoolYear}</td>
                <td className="px-4 py-3">
                  <span className="rounded-full bg-primary-50 px-3 py-1 text-xs font-semibold text-primary-700">
                    {item.referralType}
                  </span>
                </td>
                <td className="px-4 py-3 text-slate-800">{item.language}</td>
                <td className="px-4 py-3 text-slate-800">
                  {item.dateCalled ? formatDate(item.dateCalled) : "—"}
                </td>
                <td className="px-4 py-3 text-slate-800">
                  {item.dateEmailed ? formatDate(item.dateEmailed) : "—"}
                </td>
                <td className="px-4 py-3 text-right">
                  <div className="flex justify-end gap-2">
                    <button
                      onClick={() => onEdit(item)}
                      className="rounded-lg border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => onDelete(item.id)}
                      className="rounded-lg border border-red-200 bg-red-50 px-3 py-1 text-xs font-semibold text-red-600 transition hover:bg-red-100"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

