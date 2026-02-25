export type MonthRange = { start: string; end: string };
export type WeekRange = { start: string; end: string };

export function todayISO(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function ymKey(dateISO: string): string {
  return dateISO.slice(0, 7);
}

export function getMonthRange(ym: string): MonthRange {
  const [year, month] = ym.split("-").map(Number);
  const start = `${ym}-01`;
  const lastDay = new Date(year, month, 0).getDate();
  const end = `${ym}-${String(lastDay).padStart(2, "0")}`;
  return { start, end };
}

export function getWeekRange(dateISO: string): WeekRange {
  const [y, m, d] = dateISO.split("-").map(Number);
  const date = new Date(y, m - 1, d);
  const day = date.getDay();
  const diffToMonday = day === 0 ? -6 : 1 - day;
  const monday = new Date(y, m - 1, d + diffToMonday);
  const sunday = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + 6);
  return {
    start: toISO(monday),
    end: toISO(sunday),
  };
}

export function formatYMD(dateISO: string): string {
  const [year, month, day] = dateISO.split("-");
  return `${year}/${month}/${day}`;
}

const JP_DAYS = ["日", "月", "火", "水", "木", "金", "土"] as const;

export function formatJPDate(dateISO: string): string {
  const [y, m, d] = dateISO.split("-").map(Number);
  const date = new Date(y, m - 1, d);
  const weekday = JP_DAYS[date.getDay()];
  return `${y}/${String(m).padStart(2, "0")}/${String(d).padStart(2, "0")}（${weekday}）`;
}

export function adjacentMonth(ym: string, delta: 1 | -1): string {
  const [y, m] = ym.split("-").map(Number);
  const d = new Date(y, m - 1 + delta, 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
}

function toISO(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}
