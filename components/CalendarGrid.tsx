import type { ScheduleItem } from "@/lib/types";

const WEEKDAYS = ["日", "月", "火", "水", "木", "金", "土"] as const;

type Props = {
  ym: string;
  today: string;
  selectedDate: string | null;
  schedules: ScheduleItem[];
  onSelectDate: (dateISO: string) => void;
  onPrevMonth: () => void;
  onNextMonth: () => void;
};

function buildCalendarDays(ym: string): Array<{ dateISO: string; current: boolean }> {
  const [y, m] = ym.split("-").map(Number);
  const firstDay = new Date(y, m - 1, 1).getDay(); // 0=Sun
  const daysInMonth = new Date(y, m, 0).getDate();
  const daysInPrev = new Date(y, m - 1, 0).getDate();

  const cells: Array<{ dateISO: string; current: boolean }> = [];

  // Padding from previous month
  for (let i = firstDay - 1; i >= 0; i--) {
    const d = daysInPrev - i;
    const prevM = m - 1 === 0 ? 12 : m - 1;
    const prevY = m - 1 === 0 ? y - 1 : y;
    cells.push({
      dateISO: `${prevY}-${String(prevM).padStart(2, "0")}-${String(d).padStart(2, "0")}`,
      current: false,
    });
  }

  // Current month days
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push({
      dateISO: `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`,
      current: true,
    });
  }

  // Padding to complete last row
  const remaining = 7 - (cells.length % 7);
  if (remaining < 7) {
    const nextM = m + 1 === 13 ? 1 : m + 1;
    const nextY = m + 1 === 13 ? y + 1 : y;
    for (let d = 1; d <= remaining; d++) {
      cells.push({
        dateISO: `${nextY}-${String(nextM).padStart(2, "0")}-${String(d).padStart(2, "0")}`,
        current: false,
      });
    }
  }

  return cells;
}

export default function CalendarGrid({
  ym,
  today,
  selectedDate,
  schedules,
  onSelectDate,
  onPrevMonth,
  onNextMonth,
}: Props) {
  const [y, m] = ym.split("-").map(Number);
  const cells = buildCalendarDays(ym);

  const scheduleDateSet = new Set(schedules.map((s) => s.dateISO));

  return (
    <div>
      {/* Month nav */}
      <div className="flex items-center gap-4 mb-5">
        <button
          onClick={onPrevMonth}
          className="w-8 h-8 rounded-lg bg-white border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors flex items-center justify-center text-sm"
        >
          ‹
        </button>
        <h2 className="text-base font-bold text-gray-800 flex-1 text-center">
          {y}年 {m}月
        </h2>
        <button
          onClick={onNextMonth}
          className="w-8 h-8 rounded-lg bg-white border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors flex items-center justify-center text-sm"
        >
          ›
        </button>
      </div>

      {/* Weekday headers */}
      <div className="grid grid-cols-7 mb-1">
        {WEEKDAYS.map((w, i) => (
          <div
            key={w}
            className={`text-center text-xs font-semibold py-1 ${
              i === 0 ? "text-red-400" : i === 6 ? "text-blue-400" : "text-gray-400"
            }`}
          >
            {w}
          </div>
        ))}
      </div>

      {/* Day cells */}
      <div className="grid grid-cols-7 gap-0.5">
        {cells.map(({ dateISO, current }) => {
          const dayNum = Number(dateISO.split("-")[2]);
          const dow = new Date(...(dateISO.split("-").map(Number) as [number, number, number]));
          const dowIndex = new Date(
            Number(dateISO.split("-")[0]),
            Number(dateISO.split("-")[1]) - 1,
            Number(dateISO.split("-")[2])
          ).getDay();
          const isToday = dateISO === today;
          const isSelected = dateISO === selectedDate;
          const hasSchedule = scheduleDateSet.has(dateISO);

          return (
            <button
              key={dateISO}
              onClick={() => current && onSelectDate(dateISO)}
              disabled={!current}
              className={`
                relative flex flex-col items-center justify-center h-10 rounded-lg text-sm transition-all
                ${!current ? "opacity-25 cursor-default" : "cursor-pointer hover:bg-indigo-50"}
                ${isSelected && current ? "bg-indigo-600 text-white hover:bg-indigo-700" : ""}
                ${isToday && !isSelected ? "ring-2 ring-indigo-400 ring-inset font-bold" : ""}
                ${!isSelected && !isToday && dowIndex === 0 ? "text-red-500" : ""}
                ${!isSelected && !isToday && dowIndex === 6 ? "text-blue-500" : ""}
                ${!isSelected && !isToday && current && dowIndex !== 0 && dowIndex !== 6 ? "text-gray-700" : ""}
              `}
            >
              <span>{dayNum}</span>
              {hasSchedule && current && (
                <span
                  className={`absolute bottom-1 w-1 h-1 rounded-full ${
                    isSelected ? "bg-white" : "bg-indigo-400"
                  }`}
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
