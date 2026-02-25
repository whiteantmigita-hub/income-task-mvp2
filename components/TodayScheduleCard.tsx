import type { ScheduleItem, ScheduleType } from "@/lib/types";

const TYPE_LABEL: Record<ScheduleType, string> = {
  work: "稼働",
  off:  "休み",
  note: "メモ",
};

const TYPE_COLOR: Record<ScheduleType, string> = {
  work: "bg-indigo-100 text-indigo-700",
  off:  "bg-orange-100 text-orange-700",
  note: "bg-gray-100 text-gray-600",
};

type Props = {
  items: ScheduleItem[];
};

export default function TodayScheduleCard({ items }: Props) {
  if (items.length === 0) {
    return (
      <p className="text-xs text-gray-400 mt-1">予定なし</p>
    );
  }

  return (
    <ul className="mt-1 space-y-1.5">
      {items.map((item) => (
        <li key={item.id} className="flex items-start gap-2">
          <span
            className={`shrink-0 text-[10px] font-semibold px-1.5 py-0.5 rounded-md ${TYPE_COLOR[item.type]}`}
          >
            {TYPE_LABEL[item.type]}
          </span>
          <div className="min-w-0">
            <p className="text-xs text-gray-700 font-medium truncate">{item.title}</p>
            {item.note && (
              <p className="text-[10px] text-gray-400 truncate">{item.note}</p>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}
