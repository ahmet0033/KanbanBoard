import { useDroppable } from "@dnd-kit/core";
import KanbanCard from "./KanbanCard";
import ColumnFilter from "./ColumnFilter";
import type { Column, Task, SortMode } from "../types/kanban";

type KanbanColumnProps = {
  column: Column;
  sortMode: SortMode;
  onSortModeChange: (mode: SortMode) => void;
  onAddTask: (columnId: string) => void;
  onEditTask: (task: Task) => void;
  onDeleteTask: (task: Task) => void;
};

const priorityWeight: Record<string, number> = { Düşük: 0, Orta: 1, Yüksek: 2 };

function sortTasks(tasks: Task[], mode: SortMode): Task[] {
  const sorted = [...tasks];
  switch (mode) {
    case "priority-asc":
      sorted.sort((a, b) => priorityWeight[a.priority] - priorityWeight[b.priority]);
      break;
    case "priority-desc": 
      sorted.sort((a, b) => priorityWeight[b.priority] - priorityWeight[a.priority]);
      break;
    case "newest":
      sorted.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      break;
    case "oldest":
      sorted.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
      break;
    case "alpha-asc":
      sorted.sort((a, b) => a.title.localeCompare(b.title));
      break;
    case "alpha-desc":
      sorted.sort((a, b) => b.title.localeCompare(a.title));
      break;
    default:
      return tasks;
  }
  return sorted;
}

function KanbanColumn({
  column,
  sortMode,
  onSortModeChange,
  onAddTask,
  onEditTask,
  onDeleteTask,
}: KanbanColumnProps) {
  const { isOver, setNodeRef } = useDroppable({ id: column.id });
  const displayedTasks = sortTasks(column.tasks, sortMode);
  const isEmpty = displayedTasks.length === 0;

  return (
    <section
      ref={setNodeRef}
      className={`flex h-full flex-col rounded-lg border bg-surface/90 shadow-sm backdrop-blur transition-all duration-200 ${
        isOver
          ? "scale-[1.01] border-primary-300 bg-primary-50/40 shadow-md ring-2 ring-primary-200"
          : "border-border/70"
      }`}
    >
      {/* Header */}
      <header className="flex items-center justify-between gap-3 border-b border-border/60 px-4 py-3.5">
        <div className="flex min-w-0 items-center gap-2.5">
          <h2 className="truncate font-heading text-[15px] font-semibold tracking-tight text-text-primary">
            {column.title}
          </h2>
          <span className="inline-flex shrink-0 items-center rounded-full bg-primary-100/70 px-2 py-0.5 text-xs font-medium tabular-nums text-primary-700">
            {column.tasks.length}
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-1">
          <ColumnFilter sortMode={sortMode} onChange={onSortModeChange} />
          {column.title === "Yapılacak" && (
            <button
              onClick={() => onAddTask(column.id)}
              className="grid size-7 place-items-center rounded-sm text-text-tertiary outline-none transition hover:bg-primary-100 hover:text-primary-700 focus-visible:ring-2 focus-visible:ring-primary-300"
              title="Görev ekle"
              aria-label="Görev ekle"
            >
              <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
              </svg>
            </button>
          )}
        </div>
      </header>

      {/* Body */}
      <div className="min-h-0 flex-1 overflow-y-auto px-4 py-4 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-border [&::-webkit-scrollbar-track]:bg-transparent">
        {isEmpty ? (
          <div
            className={`flex h-full min-h-32 flex-col items-center justify-center gap-2 rounded-lg border border-dashed px-4 text-center transition-colors ${
              isOver ? "border-primary-300 bg-primary-50/40" : "border-border/70"
            }`}
          >
            <p className="text-sm text-text-tertiary">
              {isOver ? "Buraya bırak" : "Henüz görev yok"}
            </p>
            {!isOver && column.title === "Yapılacak" && (
              <button
                onClick={() => onAddTask(column.id)}
                className="text-sm font-medium text-primary-600 transition hover:text-primary-700"
              >
                Görev ekle
              </button>
            )}
          </div>
        ) : (
          <div className="space-y-3">
            {displayedTasks.map((task) => (
              <KanbanCard
                key={task.id}
                task={task}
                columnId={column.id}
                onEdit={onEditTask}
                onDelete={onDeleteTask}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default KanbanColumn;