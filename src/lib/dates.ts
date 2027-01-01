import { differenceInCalendarDays, format, parseISO } from "date-fns";

/** Dates are stored as plain `YYYY-MM-DD` strings so time zones can never shift a due date. */
export const toISODate = (date: Date) => format(date, "yyyy-MM-dd");
export const todayISO = () => toISODate(new Date());
export const formatDate = (iso: string, pattern = "MMM d, yyyy") => format(parseISO(iso), pattern);
export const daysBetween = (fromISO: string, toISO: string) =>
  differenceInCalendarDays(parseISO(toISO), parseISO(fromISO));
