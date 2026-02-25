import type { EarningEntry, Source, Plan } from "./types";
import type { WeekRange } from "./date";
import { ymKey } from "./date";

export type PlanResult = {
  remaining: number;
  deals: number;
  perDayDeals: number;
};

export type WeeklyStats = {
  thisWeekTotal: number;
  remainingDays: number;
  requiredAvgPerDay: number;
};

export function addEntry(entries: EarningEntry[], entry: EarningEntry): EarningEntry[] {
  return [...entries, entry];
}

export function deleteEntry(entries: EarningEntry[], id: string): EarningEntry[] {
  return entries.filter((e) => e.id !== id);
}

export function listByMonth(entries: EarningEntry[], ym: string): EarningEntry[] {
  return entries
    .filter((e) => ymKey(e.dateISO) === ym)
    .sort((a, b) => b.dateISO.localeCompare(a.dateISO));
}

export function sumByMonth(entries: EarningEntry[], ym: string): number {
  return listByMonth(entries, ym).reduce((sum, e) => sum + e.amount, 0);
}

export function sumDailyInMonth(entries: EarningEntry[], ym: string): Record<string, number> {
  return listByMonth(entries, ym).reduce<Record<string, number>>((acc, e) => {
    acc[e.dateISO] = (acc[e.dateISO] ?? 0) + e.amount;
    return acc;
  }, {});
}

export function sumByWeek(entries: EarningEntry[], weekRange: WeekRange): number {
  return entries
    .filter((e) => e.dateISO >= weekRange.start && e.dateISO <= weekRange.end)
    .reduce((sum, e) => sum + e.amount, 0);
}

export function filterBySource(
  entries: EarningEntry[],
  source: Source | "all"
): EarningEntry[] {
  if (source === "all") return entries;
  return entries.filter((e) => e.source === source);
}

export function calcPlanResult(plan: Plan): PlanResult {
  const remaining = Math.max(plan.target - plan.partTime, 0);
  const deals = plan.unitPrice > 0 ? Math.ceil(remaining / plan.unitPrice) : 0;
  const perDayDeals = plan.workDays > 0 ? Math.ceil(deals / plan.workDays) : 0;
  return { remaining, deals, perDayDeals };
}

export function calcWeeklyStats(
  entries: EarningEntry[],
  target: number,
  currentMonthTotal: number,
  weekRange: WeekRange,
  today: string
): WeeklyStats {
  const thisWeekTotal = sumByWeek(entries, weekRange);
  const remaining = Math.max(target - currentMonthTotal, 0);

  const [ty, tm, td] = today.split("-").map(Number);
  const [ey, em, ed] = weekRange.end.split("-").map(Number);
  const todayTime = new Date(ty, tm - 1, td).getTime();
  const endTime = new Date(ey, em - 1, ed).getTime();
  const remainingDays = Math.max(
    Math.round((endTime - todayTime) / (1000 * 60 * 60 * 24)) + 1,
    0
  );

  const requiredAvgPerDay = remainingDays > 0 ? Math.ceil(remaining / remainingDays) : 0;
  return { thisWeekTotal, remainingDays, requiredAvgPerDay };
}
