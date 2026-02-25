import { t } from "@/lib/i18n/t";
import { formatJPY } from "@/lib/format";

type Props = {
  remaining: number;
  deals: number;
  perDayDeals: number;
};

export default function ResultCard({ remaining, deals, perDayDeals }: Props) {
  return (
    <div className="bg-indigo-600 rounded-2xl p-5 shadow text-white">
      <h2 className="text-sm font-semibold opacity-80 mb-3">{t("sectionResult")}</h2>
      <div className="grid grid-cols-3 gap-3 text-center">
        <div className="bg-white/10 rounded-xl p-3">
          <p className="text-xs opacity-70 mb-1">{t("remaining")}</p>
          <p className="text-lg font-bold">{formatJPY(remaining)}</p>
        </div>
        <div className="bg-white/10 rounded-xl p-3">
          <p className="text-xs opacity-70 mb-1">{t("deals")}</p>
          <p className="text-lg font-bold">{deals}{t("dealsUnit")}</p>
        </div>
        <div className="bg-white/10 rounded-xl p-3">
          <p className="text-xs opacity-70 mb-1">{t("perDay")}</p>
          <p className="text-lg font-bold">{perDayDeals}{t("dealsUnit")}</p>
        </div>
      </div>
    </div>
  );
}
