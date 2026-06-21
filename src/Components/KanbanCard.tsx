import { useDraggable } from "@dnd-kit/core";
import type { Task } from "../types/kanban";

type KanbanCardProps = {
  task: Task;
  columnId: string;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
};

const priorityDotColors = {
  Yüksek: "bg-error",
  Orta: "bg-warning",
  Düşük: "bg-success",
};

function formatRelativeTime(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "Az önce";
  if (mins < 60) return `${mins}dk önce`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}s önce`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}g önce`;
  return new Date(dateStr).toLocaleDateString();
}

function KanbanCard({ task, columnId, onEdit, onDelete }: KanbanCardProps) {
  const { attributes, listeners, setNodeRef, transform, isDragging } =
    useDraggable({
      id: task.id,
      data: { task, columnId },
    });

  const style = transform
    ? { transform: `translate3d(${transform.x}px, ${transform.y}px, 0)` }
    : undefined;

  return (
    <article
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className={`group relative cursor-grab active:cursor-grabbing rounded-sm border bg-surface p-4 shadow-sm transition ${
        isDragging
          ? "border-primary-400 opacity-50 shadow-lg"
          : "border-primary-200 hover:-translate-y-1 hover:shadow-md"
      }`}
    >
      <div className="absolute right-2 top-2 flex gap-1 opacity-0 transition group-hover:opacity-100">
        <button
          type="button"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={() => onEdit(task)}
          className="grid size-7 place-items-center rounded-sm text-text-tertiary transition hover:bg-primary-50 hover:text-primary-700"
          title="Görevi düzenle"
        >
          <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L6.832 19.82a4.5 4.5 0 01-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 011.13-1.897L16.863 4.487zm0 0L19.5 7.125" />
          </svg>
        </button>
        <button
          type="button"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={() => onDelete(task)}
          className="grid size-7 place-items-center rounded-sm text-text-tertiary transition hover:bg-error/10 hover:text-error"
          title="Görevi sil"
        >
          <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </div>

      <h3 className="mb-1 pr-14 font-heading text-base font-semibold text-text-primary">
        {task.title}
      </h3>

      <p className="mb-4 text-sm leading-6 text-text-secondary">
        {task.description}
      </p>

      <div className="flex items-center justify-between">
        {columnId !== "done" ? (
          <span className="flex items-center gap-1.5 text-xs font-semibold">
            <span className={`inline-block size-3 rounded-full ${priorityDotColors[task.priority]}`} />
            {task.priority} öncelik
          </span>
        ) : (
          <span className="flex items-center gap-1.5 text-xs font-semibold text-success">
            <svg className="size-3.5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
            </svg>
            Tamamlandı
          </span>
        )}
        <span className={`text-xs font-medium text-text-tertiary ${columnId === "done" ? "ml-auto" : ""}`}>
          {formatRelativeTime(task.createdAt)}
        </span>
      </div>
    </article>
  );
}

export default KanbanCard;
