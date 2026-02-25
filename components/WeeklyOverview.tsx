import { t } from "@/lib/i18n/t";
import { formatJPY } from "@/lib/format";

type Props = {
  thisWeekTotal: number;
  remainingDays: number;
  requiredAvgPerDay: number;
};

export default function WeeklyOverview({ thisWeekTotal, remainingDays, requiredAvgPerDay }: Props) {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
      <h2 className="text-sm font-semibold text-gray-500 mb-4">{t("sectionWeekly")}</h2>
      <div className="grid grid-cols-3 gap-3 text-center">
        <div className="bg-gray-50 rounded-xl p-3">
          <p className="text-xs text-gray-400 mb-1">{t("thisWeekTotal")}</p>
          <p className="text-base font-bold text-gray-800">
            {formatJPY(thisWeekTotal)}
          </p>
        </div>
        <div className="bg-gray-50 rounded-xl p-3">
          <p className="text-xs text-gray-400 mb-1">{t("remainingDays")}</p>
          <p className="text-base font-bold text-gray-800">{remainingDays}{t("daysUnit")}</p>
        </div>
        <div className="bg-gray-50 rounded-xl p-3">
          <p className="text-xs text-gray-400 mb-1">{t("requiredAvgPerDay")}</p>
          <p className="text-base font-bold text-indigo-600">
            {formatJPY(requiredAvgPerDay)}
          </p>
        </div>
      </div>
    </div>
  );
}
