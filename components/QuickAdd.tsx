import type { Source } from "@/lib/types";
import { todayISO } from "@/lib/date";
import { t } from "@/lib/i18n/t";
import { formatJPY } from "@/lib/format";

const AMOUNTS = [10000, 5000, 1000] as const;

type Props = {
  selectedSource: Source;
  onAdd: (amount: number, dateISO: string, source: Source) => void;
};

export default function QuickAdd({ selectedSource, onAdd }: Props) {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
      <h2 className="text-sm font-semibold text-gray-500 mb-3">{t("addEarning")}</h2>
      <div className="flex gap-3">
        {AMOUNTS.map((amount) => (
          <button
            key={amount}
            onClick={() => onAdd(amount, todayISO(), selectedSource)}
            className="flex-1 py-3 rounded-xl bg-indigo-50 text-indigo-700 font-bold text-sm
              hover:bg-indigo-100 active:scale-95 transition-all"
          >
            +{formatJPY(amount)}
          </button>
        ))}
      </div>
    </div>
  );
}
