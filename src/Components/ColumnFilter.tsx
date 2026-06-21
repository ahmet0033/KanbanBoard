import { useState } from "react";
import type { SortMode } from "../types/kanban";

type ColumnFilterProps = {
  sortMode: SortMode;
  onChange: (mode: SortMode) => void;
};

const options: { value: SortMode; label: string }[] = [
  { value: "default", label: "Varsayılan" },
  { value: "priority-asc", label: "Öncelik ↑" },
  { value: "priority-desc", label: "Öncelik ↓" },
  { value: "newest", label: "Önce en yeniler" },
  { value: "oldest", label: "Önce en eskiler" },
  { value: "alpha-asc", label: "A → Z" },
  { value: "alpha-desc", label: "Z → A" },
];

function ColumnFilter({ sortMode, onChange }: ColumnFilterProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((p) => !p)}
        className="grid size-7 place-items-center rounded-sm text-text-tertiary transition hover:bg-surface-secondary hover:text-text-primary"
        title="Görevleri sırala"
      >
        <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 7h6M3 12h10M3 17h14" />
        </svg>
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
          <div className="absolute right-0 top-full z-20 mt-1 w-44 rounded-sm border border-border bg-surface py-1 shadow-lg">
            {options.map((opt) => (
              <button
                key={opt.value}
                onClick={() => {
                  onChange(opt.value);
                  setOpen(false);
                }}
                className={`flex w-full items-center px-4 py-2 text-left text-sm transition ${
                  sortMode === opt.value
                    ? "bg-primary-50 font-semibold text-primary-700"
                    : "text-text-secondary hover:bg-surface-secondary"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default ColumnFilter;
