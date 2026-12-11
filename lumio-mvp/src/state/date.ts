// Date helpers for the virtual "today" (real date + day offset, SRS state rule 4).

export function toISODate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function startOfDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

export function addDays(date: Date, days: number): Date {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}

export function realToday(): Date {
  return startOfDay(new Date());
}

/** Monday-first weekday index: 0 = Monday .. 6 = Sunday. */
export function mondayFirstIndex(date: Date): number {
  const jsDay = date.getDay(); // 0 = Sunday .. 6 = Saturday
  return (jsDay + 6) % 7;
}

/** The virtual "today" the demo should show: the real date, moved by dayOffset days. */
export function virtualToday(dayOffset: number): Date {
  return addDays(realToday(), dayOffset);
}
