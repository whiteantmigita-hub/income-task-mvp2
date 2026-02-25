import type { Task, TaskTemplate } from "@/lib/types";
import { t } from "@/lib/i18n/t";

const TEMPLATE_LABELS: Record<TaskTemplate, string> = {
  weekday: t("weekday"),
  weekend: t("weekend"),
  low:     t("lowEnergy"),
};

type Props = {
  tasks: Task[];
  template: TaskTemplate;
  onToggle: (id: string) => void;
  onTemplateChange: (template: TaskTemplate) => void;
  onReset: () => void;
};

export default function TaskList({ tasks, template, onToggle, onTemplateChange, onReset }: Props) {
  const doneCount = tasks.filter((t) => t.checked).length;

  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
      <div className="flex justify-between items-center mb-4">
        <h2 className="font-semibold text-gray-700">
          {t("dailyPlan")}{" "}
          <span className="text-sm text-gray-400 font-normal">
            {doneCount}/{tasks.length}
          </span>
        </h2>
        <div className="flex gap-1.5">
          {(Object.keys(TEMPLATE_LABELS) as TaskTemplate[]).map((tmpl) => (
            <button
              key={tmpl}
              onClick={() => onTemplateChange(tmpl)}
              className={`text-xs px-3 py-1 rounded-full transition-all ${
                template === tmpl
                  ? "bg-indigo-600 text-white"
                  : "bg-gray-100 text-gray-500 hover:bg-gray-200"
              }`}
            >
              {TEMPLATE_LABELS[tmpl]}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-1 mb-4">
        {tasks.map((task) => (
          <label
            key={task.id}
            className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 cursor-pointer"
          >
            <input
              type="checkbox"
              checked={task.checked}
              onChange={() => onToggle(task.id)}
              className="w-4 h-4 rounded accent-indigo-600 shrink-0"
            />
            <span
              className={`text-sm ${
                task.checked ? "line-through text-gray-400" : "text-gray-700"
              }`}
            >
              {task.label}
            </span>
          </label>
        ))}
      </div>

      <button
        onClick={onReset}
        className="w-full py-2 text-sm text-gray-500 bg-gray-50 hover:bg-gray-100 rounded-xl transition-colors"
      >
        {t("reset")}
      </button>
    </div>
  );
}
