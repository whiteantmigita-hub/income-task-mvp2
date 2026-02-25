import type { Source } from "@/lib/types";
import { t } from "@/lib/i18n/t";

type SourceOption = { value: Source | "all"; label: string };

const OPTIONS: SourceOption[] = [
  { value: "all",      label: t("filterAll") },
  { value: "side",     label: t("filterSide") },
  { value: "parttime", label: t("filterParttime") },
  { value: "other",    label: t("filterOther") },
];

type Props = {
  selected: Source | "all";
  onChange: (source: Source | "all") => void;
};

export default function SourceFilter({ selected, onChange }: Props) {
  return (
    <div className="flex gap-2 flex-wrap">
      {OPTIONS.map((opt) => (
        <button
          key={opt.value}
          onClick={() => onChange(opt.value)}
          className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
            selected === opt.value
              ? "bg-indigo-600 text-white"
              : "bg-gray-100 text-gray-600 hover:bg-gray-200"
          }`}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
