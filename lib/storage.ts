import type { EarningEntry, Plan, ScheduleItem } from "./types";

const KEYS = {
  earnings: "income_task_earnings",
  plan: "income_task_plan",
  taskChecked: "income_task_checked",
  schedule: "income_task_schedule",
} as const;

export function loadEarnings(): EarningEntry[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(KEYS.earnings);
    return raw ? (JSON.parse(raw) as EarningEntry[]) : [];
  } catch {
    return [];
  }
}

export function saveEarnings(entries: EarningEntry[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEYS.earnings, JSON.stringify(entries));
}

export function loadPlan(): Plan | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(KEYS.plan);
    return raw ? (JSON.parse(raw) as Plan) : null;
  } catch {
    return null;
  }
}

export function savePlan(plan: Plan): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEYS.plan, JSON.stringify(plan));
}

export function loadTaskChecked(): Record<string, boolean> {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(KEYS.taskChecked);
    return raw ? (JSON.parse(raw) as Record<string, boolean>) : {};
  } catch {
    return {};
  }
}

export function saveTaskChecked(checked: Record<string, boolean>): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEYS.taskChecked, JSON.stringify(checked));
}

export function loadSchedule(): ScheduleItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(KEYS.schedule);
    return raw ? (JSON.parse(raw) as ScheduleItem[]) : [];
  } catch {
    return [];
  }
}

export function saveSchedule(items: ScheduleItem[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEYS.schedule, JSON.stringify(items));
}
