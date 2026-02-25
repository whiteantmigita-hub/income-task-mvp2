import type { EarningEntry } from "./types";
import { listByMonth } from "./earnings";
import { formatYMD } from "./date";

export function exportCSV(entries: EarningEntry[], ym: string): void {
  const monthly = listByMonth(entries, ym);
  const header = ["日付", "金額", "ソース", "メモ"].join(",");
  const rows = monthly.map((e) =>
    [formatYMD(e.dateISO), e.amount, e.source, e.note ?? ""]
      .map((v) => `"${v}"`)
      .join(",")
  );
  const csv = [header, ...rows].join("\n");

  const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `earnings_${ym}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}
