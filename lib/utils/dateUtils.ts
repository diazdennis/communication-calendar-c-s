import { format, parseISO } from "date-fns";

export const formatDate = (date: string | Date, fmt = "PP") => {
  const value = typeof date === "string" ? parseISO(date) : date;
  return format(value, fmt);
};

export const formatDateTime = (date: string | Date, fmt = "PPp") => {
  const value = typeof date === "string" ? parseISO(date) : date;
  return format(value, fmt);
};

