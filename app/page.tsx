"use client";

import { useState, useEffect } from "react";
import type { Plan, Task, TaskTemplate, ScheduleItem } from "@/lib/types";
import { loadPlan, savePlan, loadTaskChecked, saveTaskChecked, loadEarnings, loadSchedule } from "@/lib/storage";
import { calcPlanResult, sumByMonth } from "@/lib/earnings";
import { generateTasks } from "@/lib/tasks";
import { ymKey, todayISO, formatJPDate } from "@/lib/date";
import { formatJPY } from "@/lib/format";
import { getScheduleForDate } from "@/lib/schedule";
import InputForm from "@/components/InputForm";
import ResultCard from "@/components/ResultCard";
import TaskList from "@/components/TaskList";
import TodayScheduleCard from "@/components/TodayScheduleCard";
import { t } from "@/lib/i18n/t";

const DEFAULT_PLAN: Plan = { target: 0, partTime: 0, unitPrice: 0, workDays: 20 };

function applyChecked(tasks: Task[], checkedMap: Record<string, boolean>): Task[] {
  return tasks.map((task) => ({ ...task, checked: checkedMap[task.id] ?? false }));
}

export default function Home() {
  const [plan, setPlan] = useState<Plan>(DEFAULT_PLAN);
  const [template, setTemplate] = useState<TaskTemplate>("weekday");
  const [tasks, setTasks] = useState<Task[]>([]);
  const [monthTotal, setMonthTotal] = useState(0);
  const [today, setToday] = useState<string>("");
  const [todaySchedule, setTodaySchedule] = useState<ScheduleItem[]>([]);

  // Restore from localStorage
  useEffect(() => {
    const savedPlan = loadPlan() ?? DEFAULT_PLAN;
    const checked = loadTaskChecked();
    const { perDayDeals } = calcPlanResult(savedPlan);
    const earnings = loadEarnings();
    const currentDay = todayISO();
    const schedules = loadSchedule();
    setPlan(savedPlan);
    setTasks(applyChecked(generateTasks("weekday", perDayDeals), checked));
    setMonthTotal(sumByMonth(earnings, ymKey(currentDay)));
    setToday(currentDay);
    setTodaySchedule(getScheduleForDate(schedules, currentDay));
  }, []);

  // 日付を1分ごとにチェックして更新
  useEffect(() => {
    const id = setInterval(() => {
      const current = todayISO();
      setToday((prev) => {
        if (prev !== current) {
          const schedules = loadSchedule();
          setTodaySchedule(getScheduleForDate(schedules, current));
        }
        return current;
      });
    }, 60_000);
    return () => clearInterval(id);
  }, []);

  // Persist to localStorage
  useEffect(() => {
    savePlan(plan);
    saveTaskChecked(Object.fromEntries(tasks.map((task) => [task.id, task.checked])));
  }, [plan, tasks]);

  const result = calcPlanResult(plan);
  const doneCount = tasks.filter((task) => task.checked).length;
  const taskPercent = tasks.length > 0 ? Math.round((doneCount / tasks.length) * 100) : 0;
  const monthPercent = plan.target > 0 ? Math.min(Math.round((monthTotal / plan.target) * 100), 100) : 0;

  function handlePlanChange(field: keyof Plan, value: number) {
    const next = { ...plan, [field]: value };
    const { perDayDeals } = calcPlanResult(next);
    const checkedMap = Object.fromEntries(tasks.map((task) => [task.id, task.checked]));
    setPlan(next);
    setTasks(applyChecked(generateTasks(template, perDayDeals), checkedMap));
  }

  function handleTemplateChange(tmpl: TaskTemplate) {
    const checkedMap = Object.fromEntries(tasks.map((task) => [task.id, task.checked]));
    setTemplate(tmpl);
    setTasks(applyChecked(generateTasks(tmpl, result.perDayDeals), checkedMap));
  }

  function handleToggle(id: string) {
    setTasks((prev) => prev.map((task) => (task.id === id ? { ...task, checked: !task.checked } : task)));
  }

  function handleReset() {
    setPlan(DEFAULT_PLAN);
    setTemplate("weekday");
    setTasks(generateTasks("weekday", 0));
  }

  return (
    <div className="flex min-h-screen">
      {/* ── Panel 1: 目標設定 ── */}
      <div className="w-72 shrink-0 border-r border-gray-100 bg-white flex flex-col">
        <div className="p-6 border-b border-gray-50">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
            {t("sectionGoal")}
          </p>
        </div>
        <div className="p-6 flex-1">
          <InputForm plan={plan} onChange={handlePlanChange} />
        </div>
      </div>

      {/* ── Panel 2: 計算結果 ── */}
      <div className="w-64 shrink-0 border-r border-gray-100 bg-white flex flex-col">
        <div className="p-6 border-b border-gray-50">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
            {t("sectionResult")}
          </p>
        </div>
        <div className="p-6 flex-1">
          <ResultCard
            remaining={result.remaining}
            deals={result.deals}
            perDayDeals={result.perDayDeals}
          />
        </div>
      </div>

      {/* ── Panel 3: デイリープラン ── */}
      <div className="flex-1 bg-slate-50 flex flex-col">
        <div className="px-6 py-6 border-b border-slate-100">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
            {t("dailyPlan")}
          </p>
        </div>
        <div className="p-6 flex-1">
          <TaskList
            tasks={tasks}
            template={template}
            onToggle={handleToggle}
            onTemplateChange={handleTemplateChange}
            onReset={handleReset}
          />
        </div>
      </div>

      {/* ── Right Summary ── */}
      <div className="w-60 shrink-0 border-l border-gray-100 bg-white flex flex-col">
        <div className="p-6 border-b border-gray-50">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">サマリ</p>
        </div>
        <div className="p-6 space-y-4 flex-1">
          {/* Today date */}
          {today && (
            <div className="bg-slate-50 rounded-2xl p-4">
              <p className="text-xs text-gray-400 mb-1">今日</p>
              <p className="text-sm font-bold text-gray-800 tabular-nums">{formatJPDate(today)}</p>
              <div className="mt-2 border-t border-gray-100 pt-2">
                <p className="text-xs text-gray-400 mb-1">今日の予定</p>
                <TodayScheduleCard items={todaySchedule} />
              </div>
            </div>
          )}
          {/* Task completion */}
          <div className="bg-slate-50 rounded-2xl p-4">
            <p className="text-xs text-gray-400 mb-2">{t("dailyPlan")}</p>
            <p className="text-3xl font-bold text-gray-800 leading-none">
              {doneCount}
              <span className="text-sm font-normal text-gray-400 ml-1">/ {tasks.length}</span>
            </p>
            <div className="w-full bg-gray-200 rounded-full h-1.5 mt-3">
              <div
                className="bg-indigo-500 h-1.5 rounded-full transition-all duration-500"
                style={{ width: `${taskPercent}%` }}
              />
            </div>
            <p className="text-xs text-gray-400 mt-1 text-right">{taskPercent}%</p>
          </div>

          {/* Monthly progress */}
          <div className="bg-slate-50 rounded-2xl p-4">
            <p className="text-xs text-gray-400 mb-2">{t("sectionMonthlyProgress")}</p>
            <p className="text-3xl font-bold text-indigo-600 leading-none">{monthPercent}%</p>
            <p className="text-xs text-gray-500 mt-1">{formatJPY(monthTotal)}</p>
            <p className="text-xs text-gray-400">目標: {formatJPY(plan.target)}</p>
            <div className="w-full bg-gray-200 rounded-full h-1.5 mt-3">
              <div
                className="bg-indigo-500 h-1.5 rounded-full transition-all duration-500"
                style={{ width: `${monthPercent}%` }}
              />
            </div>
          </div>

          {/* Remaining */}
          <div className="bg-indigo-50 rounded-2xl p-4">
            <p className="text-xs text-indigo-400 mb-1">{t("remaining")}</p>
            <p className="text-lg font-bold text-indigo-700">{formatJPY(result.remaining)}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
