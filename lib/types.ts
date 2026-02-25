export type Source = "side" | "parttime" | "other";

export type EarningEntry = {
  id: string;
  dateISO: string;
  amount: number;
  source: Source;
  note?: string;
};

export type TaskTemplate = "weekday" | "weekend" | "low";

export type Task = {
  id: string;
  label: string;
  checked: boolean;
};

export type Plan = {
  target: number;
  partTime: number;
  unitPrice: number;
  workDays: number;
};

export type ScheduleType = "work" | "off" | "note";

export type ScheduleItem = {
  id: string;
  dateISO: string;
  type: ScheduleType;
  title: string;
  note?: string;
};
