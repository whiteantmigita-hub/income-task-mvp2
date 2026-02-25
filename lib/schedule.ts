import type { ScheduleItem } from "./types";
import { ymKey } from "./date";

export function upsertSchedule(items: ScheduleItem[], newItem: ScheduleItem): ScheduleItem[] {
  const idx = items.findIndex((i) => i.id === newItem.id);
  if (idx >= 0) {
    return items.map((i, index) => (index === idx ? newItem : i));
  }
  return [...items, newItem];
}

export function deleteSchedule(items: ScheduleItem[], id: string): ScheduleItem[] {
  return items.filter((i) => i.id !== id);
}

export function getScheduleForDate(items: ScheduleItem[], dateISO: string): ScheduleItem[] {
  return items.filter((i) => i.dateISO === dateISO);
}

export function listMonth(items: ScheduleItem[], ym: string): ScheduleItem[] {
  return items.filter((i) => ymKey(i.dateISO) === ym);
}
