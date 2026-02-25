"use client";

import { useState, useEffect } from "react";
import type { EarningEntry, Source, Plan } from "@/lib/types";
import { loadEarnings, saveEarnings, loadPlan } from "@/lib/storage";
import {
  addEntry,
  deleteEntry,
  listByMonth,
  sumByMonth,
  filterBySource,
  calcWeeklyStats,
} from "@/lib/earnings";
import { todayISO, ymKey, getWeekRange } from "@/lib/date";
import { formatJPY } from "@/lib/format";
import { exportCSV } from "@/lib/export";
import MonthlyProgress from "@/components/MonthlyProgress";
import WeeklyOverview from "@/components/WeeklyOverview";
import QuickAdd from "@/components/QuickAdd";
import SourceFilter from "@/components/SourceFilter";
import EarningsTable from "@/components/EarningsTable";
import { t } from "@/lib/i18n/t";

const DEFAULT_PLAN: Plan = { target: 0, partTime: 0, unitPrice: 0, workDays: 20 };

const SOURCE_LABELS: Record<string, string> = {
  side:     "副業",
  parttime: "バイト",
  other:    "その他",
};

export default function EarningsPage() {
  const [entries, setEntries] = useState<EarningEntry[]>([]);
  const [selectedMonth, setSelectedMonth] = useState<string>(() => ymKey(todayISO()));
  const [selectedSource, setSelectedSource] = useState<Source | "all">("all");
  const [plan, setPlan] = useState<Plan>(DEFAULT_PLAN);

  // Restore from localStorage
  useEffect(() => {
    setEntries(loadEarnings());
    setPlan(loadPlan() ?? DEFAULT_PLAN);
  }, []);

  // Persist to localStorage
  useEffect(() => {
    saveEarnings(entries);
  }, [entries]);

  function handleAdd(amount: number, dateISO: string, source: Source) {
    const entry: EarningEntry = { id: crypto.randomUUID(), dateISO, amount, source };
    setEntries((prev) => addEntry(prev, entry));
  }

  function handleDelete(id: string) {
    setEntries((prev) => deleteEntry(prev, id));
  }

  const currentMonthTotal = sumByMonth(entries, selectedMonth);
  const weeklyStats = calcWeeklyStats(
    entries,
    plan.target,
    currentMonthTotal,
    getWeekRange(todayISO()),
    todayISO()
  );
  const monthEntries = listByMonth(entries, selectedMonth);
  const filteredEntries = filterBySource(monthEntries, selectedSource);
  const quickAddSource: Source = selectedSource === "all" ? "side" : selectedSource;

  return (
    <div className="flex min-h-screen">
      {/* ── Panel 1: 月次進捗 ── */}
      <div className="w-72 shrink-0 border-r border-gray-100 bg-white flex flex-col">
        <div className="p-6 border-b border-gray-50">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
            {t("sectionMonthlyProgress")}
          </p>
        </div>
        <div className="p-6 flex-1">
          <MonthlyProgress currentMonthTotal={currentMonthTotal} target={plan.target} />
        </div>
      </div>

      {/* ── Panel 2: 週次 ＋ クイック追加 ── */}
      <div className="w-72 shrink-0 border-r border-gray-100 bg-white flex flex-col">
        <div className="p-6 border-b border-gray-50">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
            {t("sectionWeekly")}
          </p>
        </div>
        <div className="p-6 space-y-4 flex-1">
          <WeeklyOverview
            thisWeekTotal={weeklyStats.thisWeekTotal}
            remainingDays={weeklyStats.remainingDays}
            requiredAvgPerDay={weeklyStats.requiredAvgPerDay}
          />
          <QuickAdd selectedSource={quickAddSource} onAdd={handleAdd} />
        </div>
      </div>

      {/* ── Panel 3: 収入一覧 ── */}
      <div className="flex-1 bg-slate-50 flex flex-col">
        <div className="px-6 py-6 border-b border-slate-100">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
            {t("monthlyEarnings")}
          </p>
        </div>
        <div className="p-6 flex-1">
          <EarningsTable entries={filteredEntries} onDelete={handleDelete} />
        </div>
      </div>

      {/* ── Right Summary: フィルタ ＋ 内訳 ── */}
      <div className="w-60 shrink-0 border-l border-gray-100 bg-white flex flex-col">
        <div className="p-6 border-b border-gray-50">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">フィルタ</p>
        </div>
        <div className="p-6 space-y-5 flex-1">
          {/* Source filter */}
          <div>
            <p className="text-xs text-gray-400 mb-2">収入源</p>
            <SourceFilter selected={selectedSource} onChange={setSelectedSource} />
          </div>

          {/* Month picker */}
          <div>
            <p className="text-xs text-gray-400 mb-2">対象月</p>
            <input
              type="month"
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
              className="w-full text-sm border border-gray-200 rounded-xl px-3 py-2
                focus:outline-none focus:ring-2 focus:ring-indigo-300"
            />
          </div>

          {/* Export */}
          <button
            onClick={() => exportCSV(entries, selectedMonth)}
            className="w-full py-2 text-sm bg-gray-50 text-gray-600 rounded-xl
              hover:bg-gray-100 transition-colors"
          >
            CSV エクスポート
          </button>

          {/* Source breakdown */}
          <div className="bg-slate-50 rounded-2xl p-4">
            <p className="text-xs text-gray-400 mb-3">収入内訳</p>
            <div className="space-y-2">
              {(["side", "parttime", "other"] as const).map((src) => {
                const total = filterBySource(monthEntries, src).reduce((s, e) => s + e.amount, 0);
                return (
                  <div key={src} className="flex justify-between items-center text-xs">
                    <span className="text-gray-500">{SOURCE_LABELS[src]}</span>
                    <span className="font-semibold text-gray-700">{formatJPY(total)}</span>
                  </div>
                );
              })}
              <div className="border-t border-gray-200 pt-2 flex justify-between items-center text-xs">
                <span className="text-gray-600 font-medium">合計</span>
                <span className="font-bold text-indigo-700">{formatJPY(currentMonthTotal)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
