import { t } from "@/lib/i18n/t";
import { formatJPY } from "@/lib/format";

type Props = {
  currentMonthTotal: number;
  target: number;
};

export default function MonthlyProgress({ currentMonthTotal, target }: Props) {
  const remaining = Math.max(target - currentMonthTotal, 0);
  const percent = target > 0 ? Math.min(Math.round((currentMonthTotal / target) * 100), 100) : 0;

  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
      <div className="flex justify-between items-center mb-3">
        <h2 className="text-sm font-semibold text-gray-500">{t("sectionMonthlyProgress")}</h2>
        <span className="text-lg font-bold text-indigo-600">{percent}%</span>
      </div>
      <div className="w-full bg-gray-100 rounded-full h-3 mb-4">
        <div
          className="bg-indigo-500 h-3 rounded-full transition-all duration-500"
          style={{ width: `${percent}%` }}
        />
      </div>
      <div className="flex justify-between">
        <div>
          <p className="text-xs text-gray-400 mb-0.5">{t("achieved")}</p>
          <p className="text-xl font-bold text-gray-800">{formatJPY(currentMonthTotal)}</p>
        </div>
        <div className="text-right">
          <p className="text-xs text-gray-400 mb-0.5">{t("remainingShort")}</p>
          <p className="text-xl font-bold text-orange-500">{formatJPY(remaining)}</p>
        </div>
      </div>
      <p className="text-xs text-gray-400 mt-2 text-right">
        {t("goalLabel")}: {formatJPY(target)}
      </p>
    </div>
  );
}
