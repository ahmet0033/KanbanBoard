import { useEffect, useState, useRef } from "react";
import KanbanColumn from "./KanbanColumn";
import type { Task, SortMode } from "../types/kanban";
import empty_board from "../assets/empty_board.svg"

type KanbanBoardProps = {
  projectName: string;
  projectDescription: string;
  columns: { id: string; title: string; tasks: Task[] }[];
  onRenameProject: (name: string) => void;
  onEditDescription: (description: string) => void;
  onDeleteTask: (taskId: string) => void;
  onOpenEdit: (task: Task) => void;
  onOpenAdd: (columnId: string) => void;
};

const SORT_KEY = "kanban-sort-modes";

function loadSortModes(): Record<string, SortMode> {
  try {
    const raw = localStorage.getItem(SORT_KEY);
    if (raw) return JSON.parse(raw);
  } catch { /* ignore */ }
  return {};
}

function saveSortModes(modes: Record<string, SortMode>) {
  localStorage.setItem(SORT_KEY, JSON.stringify(modes));
}

function KanbanBoard({
  projectName,
  projectDescription,
  columns,
  onRenameProject,
  onEditDescription,
  onOpenAdd,
  onOpenEdit,
  onDeleteTask,
}: KanbanBoardProps) {
  const [sortModes, setSortModes] = useState<Record<string, SortMode>>(loadSortModes);
  const [editingName, setEditingName] = useState(false);
  const [nameDraft, setNameDraft] = useState(projectName);
  const [editingDesc, setEditingDesc] = useState(false);
  const [descDraft, setDescDraft] = useState(projectDescription);
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    setNameDraft(projectName);
  }, [projectName]);

  useEffect(() => {
    if (!editingDesc) setDescDraft(projectDescription);
  }, [projectDescription, editingDesc]);

  useEffect(() => {
    saveSortModes(sortModes);
  }, [sortModes]);

  const handleSortChange = (columnId: string, mode: SortMode) => {
    setSortModes((prev) => ({ ...prev, [columnId]: mode }));
  };

  const saveName = () => {
    if (nameDraft.trim() && nameDraft !== projectName) {
      onRenameProject(nameDraft.trim());
    } else {
      setNameDraft(projectName);
    }
    setEditingName(false);
  };

  const saveDesc = () => {
    const trimmed = descDraft.trim();
    if (trimmed !== projectDescription) {
      onEditDescription(trimmed);
    }
    setEditingDesc(false);
  };

  const isEmpty = columns.every((c) => c.tasks.length === 0);

  return (
    <main className="flex-1 min-w-0 px-6 py-8">
      <section className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-2 text-sm font-medium text-accent-600">
              Proje Yönetimi
            </p>

            {editingName ? (
              <input
                autoFocus
                value={nameDraft}
                onChange={(e) => setNameDraft(e.target.value)}
                onBlur={saveName}
                onKeyDown={(e) => {
                  if (e.key === "Enter") saveName();
                  if (e.key === "Escape") {
                    setNameDraft(projectName);
                    setEditingName(false);
                  }
                }}
                className="font-heading text-4xl font-bold tracking-tight text-primary-900 bg-transparent border-b-2 border-primary-400 outline-none"
              />
            ) : (
              <h1
                onClick={() => setEditingName(true)}
                className="group font-heading text-4xl font-bold tracking-tight text-primary-900 cursor-pointer"
              >
                {projectName}
                <span className="ml-2 inline-block text-text-disabled opacity-0 transition group-hover:opacity-100">
                  <svg className="inline size-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />
                  </svg>
                </span>
              </h1>
            )}

            {editingDesc ? (
              <textarea
                autoFocus
                value={descDraft}
                onChange={(e) => setDescDraft(e.target.value)}
                onBlur={saveDesc}
                onKeyDown={(e) => {
                  if (e.key === "Escape") {
                    setDescDraft(projectDescription);
                    setEditingDesc(false);
                  }
                  if ((e.metaKey || e.ctrlKey) && e.key === "Enter") saveDesc();
                }}
                className="mt-2 block w-full max-w-2xl rounded-sm border border-primary-300 bg-white px-3 py-2 text-sm leading-6 text-text-secondary outline-none resize-none"
                rows={2}
              />
            ) : (
              <p
                onClick={() => setEditingDesc(true)}
                className="group mt-2 max-w-2xl cursor-pointer text-sm leading-6 text-text-secondary"
              >
                {projectDescription || (
                  <span className="text-text-disabled italic">Proje açıklaması ekleyin…</span>
                )}
                <span className="ml-1.5 inline-block text-text-disabled opacity-0 transition group-hover:opacity-100">
                  <svg className="inline size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />
                  </svg>
                </span>
              </p>
            )}
          </div>
        </div>

        {isEmpty ? (
          <div className="flex flex-col items-center justify-center rounded-lg">
            <img src={empty_board} alt="Pano" className="max-h-40"/>
            <p className="mb-1 mt-5 text-lg font-semibold text-text-secondary">
              Bu pano boş
            </p>
            <p className="mb-6 text-sm text-text-tertiary">
              Başlamak için herhangi bir sütuna görev ekleyin.
            </p>
            <button
              onClick={() => onOpenAdd("todo")}
              className="rounded-sm bg-primary-900 px-5 py-3 text-sm font-semibold text-text-inverse transition hover:bg-primary-800"
            >
              İlk görevi ekle
            </button>
          </div>
        ) : (
          <div className="grid gap-5 lg:grid-cols-4">
            {columns.map((column) => (
              <KanbanColumn
                key={column.id}
                column={column}
                sortMode={sortModes[column.id] ?? "default"}
                onSortModeChange={(mode) => handleSortChange(column.id, mode)}
                onAddTask={onOpenAdd}
                onEditTask={onOpenEdit}
                onDeleteTask={(task: Task) => onDeleteTask(task.id)}
              />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default KanbanBoard;
