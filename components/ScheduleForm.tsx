"use client";

import { useState } from "react";
import type { ScheduleItem, ScheduleType } from "@/lib/types";

type Props = {
  dateISO: string;
  onAdd: (item: ScheduleItem) => void;
};

const TYPE_OPTIONS: { value: ScheduleType; label: string }[] = [
  { value: "work", label: "稼働" },
  { value: "off",  label: "休み" },
  { value: "note", label: "メモ" },
];

export default function ScheduleForm({ dateISO, onAdd }: Props) {
  const [type, setType] = useState<ScheduleType>("work");
  const [title, setTitle] = useState("");
  const [note, setNote] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    onAdd({
      id: `${dateISO}-${Date.now()}`,
      dateISO,
      type,
      title: title.trim(),
      note: note.trim() || undefined,
    });
    setTitle("");
    setNote("");
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3 mt-4">
      {/* Type */}
      <div className="flex gap-2">
        {TYPE_OPTIONS.map((opt) => (
          <button
            key={opt.value}
            type="button"
            onClick={() => setType(opt.value)}
            className={`flex-1 py-1.5 text-xs font-semibold rounded-lg border transition-colors ${
              type === opt.value
                ? opt.value === "work"
                  ? "bg-indigo-600 border-indigo-600 text-white"
                  : opt.value === "off"
                  ? "bg-orange-500 border-orange-500 text-white"
                  : "bg-gray-600 border-gray-600 text-white"
                : "bg-white border-gray-200 text-gray-500 hover:bg-gray-50"
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>

      {/* Title */}
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="タイトル"
        className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-300"
      />

      {/* Note */}
      <textarea
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder="メモ（任意）"
        rows={2}
        className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-300 resize-none"
      />

      <button
        type="submit"
        className="w-full bg-indigo-600 text-white text-sm font-semibold py-2 rounded-lg hover:bg-indigo-700 transition-colors disabled:opacity-50"
        disabled={!title.trim()}
      >
        保存
      </button>
    </form>
  );
}
