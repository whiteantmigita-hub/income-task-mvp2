import type { Plan } from "@/lib/types";
import { t } from "@/lib/i18n/t";

type Field = { key: keyof Plan; label: string; prefix: string; suffix: string };

const FIELDS: Field[] = [
  { key: "target",    label: t("target"),         prefix: "¥", suffix: "" },
  { key: "partTime",  label: t("partTimeIncome"),  prefix: "¥", suffix: "" },
  { key: "unitPrice", label: t("unitPrice"),       prefix: "¥", suffix: "" },
  { key: "workDays",  label: t("workDays"),        prefix: "",  suffix: t("daysUnit") },
];

type Props = {
  plan: Plan;
  onChange: (field: keyof Plan, value: number) => void;
};

export default function InputForm({ plan, onChange }: Props) {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
      <h2 className="text-sm font-semibold text-gray-500 mb-4">{t("sectionGoal")}</h2>
      <div className="space-y-3">
        {FIELDS.map(({ key, label, prefix, suffix }) => (
          <div key={key} className="flex items-center gap-3">
            <label className="text-sm text-gray-600 w-28 shrink-0">{label}</label>
            <div className="relative flex-1">
              {prefix && (
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">
                  {prefix}
                </span>
              )}
              <input
                type="number"
                min={0}
                value={plan[key] || ""}
                onChange={(e) => onChange(key, Number(e.target.value) || 0)}
                className={`w-full border border-gray-200 rounded-xl py-2 text-right text-sm
                  focus:outline-none focus:ring-2 focus:ring-indigo-300
                  ${prefix ? "pl-7" : "pl-3"} ${suffix ? "pr-8" : "pr-3"}`}
                placeholder="0"
              />
              {suffix && (
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">
                  {suffix}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
