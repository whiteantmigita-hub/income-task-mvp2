"use client";

import { useState, useEffect } from "react";
import type { ScheduleItem } from "@/lib/types";
import { loadSchedule, saveSchedule } from "@/lib/storage";
import { upsertSchedule, deleteSchedule, getScheduleForDate, listMonth } from "@/lib/schedule";
import { todayISO, ymKey, adjacentMonth, formatJPDate } from "@/lib/date";
import CalendarGrid from "@/components/CalendarGrid";
import ScheduleForm from "@/components/ScheduleForm";
import TodayScheduleCard from "@/components/TodayScheduleCard";

export default function CalendarPage() {
  const [schedules, setSchedules] = useState<ScheduleItem[]>([]);
  const [ym, setYm] = useState(() => ymKey(todayISO()));
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [today] = useState(() => todayISO());

  // Restore
  useEffect(() => {
    setSchedules(loadSchedule());
  }, []);

  // Save
  useEffect(() => {
    saveSchedule(schedules);
  }, [schedules]);

  function handleAdd(item: ScheduleItem) {
    setSchedules((prev) => upsertSchedule(prev, item));
  }

  function handleDelete(id: string) {
    setSchedules((prev) => deleteSchedule(prev, id));
  }

  const monthSchedules = listMonth(schedules, ym);
  const selectedSchedules = selectedDate ? getScheduleForDate(schedules, selectedDate) : [];

  return (
    <div className="flex min-h-screen">
      {/* ── Calendar Panel ── */}
      <div className="flex-1 flex flex-col">
        <div className="px-6 py-6 border-b border-slate-100 bg-slate-50">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">カレンダー</p>
        </div>
        <div className="p-6 bg-slate-50 flex-1">
          <div className="bg-white rounded-2xl p-5 shadow-sm max-w-md">
            <CalendarGrid
              ym={ym}
              today={today}
              selectedDate={selectedDate}
              schedules={monthSchedules}
              onSelectDate={setSelectedDate}
              onPrevMonth={() => setYm((prev) => adjacentMonth(prev, -1))}
              onNextMonth={() => setYm((prev) => adjacentMonth(prev, 1))}
            />
          </div>
        </div>
      </div>

      {/* ── Detail Panel ── */}
      <div className="w-72 shrink-0 border-l border-gray-100 bg-white flex flex-col">
        <div className="p-6 border-b border-gray-50">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">予定</p>
        </div>
        <div className="p-6 flex-1 overflow-y-auto">
          {selectedDate ? (
            <>
              <p className="text-sm font-bold text-gray-800 mb-4">{formatJPDate(selectedDate)}</p>

              {/* Existing schedule items */}
              {selectedSchedules.length > 0 ? (
                <ul className="space-y-2 mb-5">
                  {selectedSchedules.map((item) => (
                    <li
                      key={item.id}
                      className="bg-slate-50 rounded-xl p-3 flex items-start justify-between gap-2"
                    >
                      <div className="min-w-0 flex-1">
                        <TodayScheduleCard items={[item]} />
                      </div>
                      <button
                        onClick={() => handleDelete(item.id)}
                        className="shrink-0 text-gray-300 hover:text-red-400 transition-colors text-xs mt-0.5"
                        title="削除"
                      >
                        ✕
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-xs text-gray-400 mb-5">予定なし</p>
              )}

              {/* Add form */}
              <div className="border-t border-gray-100 pt-4">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
                  予定を追加
                </p>
                <ScheduleForm dateISO={selectedDate} onAdd={handleAdd} />
              </div>
            </>
          ) : (
            <p className="text-sm text-gray-400">日付をクリックして予定を確認・追加</p>
          )}
        </div>
      </div>
    </div>
  );
}
