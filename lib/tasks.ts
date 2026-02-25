import type { Task, TaskTemplate } from "./types";

export function generateTasks(template: TaskTemplate, perDayDeals: number): Task[] {
  const t = (id: string, label: string): Task => ({ id, label, checked: false });

  if (template === "low" || perDayDeals === 0) {
    return [
      t("t1", "学習 15分"),
      t("t2", "案件リサーチ 15分"),
      t("t3", "SNS発信 1件"),
    ];
  }

  const proposals = perDayDeals * 2;

  if (template === "weekend") {
    return [
      t("t1", "案件リサーチ 30分"),
      t("t2", `提案文を${proposals}件送る`),
      t("t3", "ポートフォリオ改善 30分"),
      t("t4", "スキルアップ学習 30分"),
    ];
  }

  // weekday
  return [
    t("t1", "案件リサーチ 30分"),
    t("t2", `提案文を${proposals}件送る`),
    t("t3", "ポートフォリオ改善 15分"),
    t("t4", "進捗メモを書く"),
  ];
}
