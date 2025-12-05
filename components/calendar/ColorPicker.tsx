"use client";

import classNames from "classnames";
import { DEFAULT_EVENT_COLORS, EventColor } from "@/lib/types/calendar";

interface ColorPickerProps {
  value: EventColor;
  onChange: (color: EventColor) => void;
}

export function ColorPicker({ value, onChange }: ColorPickerProps) {
  return (
    <div className="grid grid-cols-4 gap-2 sm:grid-cols-6">
      {DEFAULT_EVENT_COLORS.map((color) => (
        <button
          key={color}
          type="button"
          onClick={() => onChange(color)}
          className={classNames(
            "h-10 w-full rounded-lg border-2 transition focus:outline-none focus:ring-2 focus:ring-primary-300",
            value === color
              ? "border-primary-500 ring-2 ring-primary-300 shadow-sm"
              : "border-transparent hover:border-slate-200"
          )}
          aria-label={`Select color ${color}`}
        >
          <span
            className="block h-full w-full rounded-md"
            style={{ backgroundColor: color }}
          />
        </button>
      ))}
    </div>
  );
}

