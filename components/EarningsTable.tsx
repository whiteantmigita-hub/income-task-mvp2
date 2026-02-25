import type { EarningEntry } from "@/lib/types";
import { formatYMD } from "@/lib/date";
import { t } from "@/lib/i18n/t";
import { formatJPY } from "@/lib/format";

const SOURCE_LABELS: Record<string, string> = {
  side:     t("filterSide"),
  parttime: t("filterParttime"),
  other:    t("filterOther"),
};

type Props = {
  entries: EarningEntry[];
  onDelete: (id: string) => void;
};

export default function EarningsTable({ entries, onDelete }: Props) {
  if (entries.length === 0) {
    return (
      <div className="bg-white rounded-2xl p-8 text-center text-gray-400 text-sm shadow-sm border border-gray-100">
        {t("noData")}
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="divide-y divide-gray-50">
        {entries.map((entry) => (
          <div key={entry.id} className="flex items-center justify-between px-5 py-3 gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-600 shrink-0">
                {SOURCE_LABELS[entry.source]}
              </span>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-gray-800">
                  {formatJPY(entry.amount)}
                </p>
                <p className="text-xs text-gray-400">{formatYMD(entry.dateISO)}</p>
              </div>
              {entry.note && (
                <p className="text-xs text-gray-400 truncate hidden sm:block">{entry.note}</p>
              )}
            </div>
            <button
              onClick={() => onDelete(entry.id)}
              className="text-xs text-red-400 hover:text-red-600 hover:bg-red-50 px-2 py-1 rounded transition-colors shrink-0"
            >
              {t("delete")}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
