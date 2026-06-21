import type { Project } from "../types/kanban";

function isProjectCompleted(project: Project): boolean {
  const totalTasks = project.columns.reduce((sum, c) => sum + c.tasks.length, 0);
  const doneTasks = project.columns.find((c) => c.title === "Tamamlandı")?.tasks.length ?? 0;
  return totalTasks === 0 || totalTasks === doneTasks;
}

type SidebarProps = {
  open: boolean;
  projects: Project[];
  activeProjectId: string;
  onSelect: (id: string) => void;
  onNew: () => void;
  onDelete: (id: string) => void;
  onClose: () => void;
};

function Sidebar({
  open,
  projects,
  activeProjectId,
  onSelect,
  onNew,
  onDelete,
  onClose,
}: SidebarProps) {
  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-30 bg-black/30 backdrop-blur-sm lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed left-0 top-0 z-40 flex h-dvh w-72 flex-col bg-surface/80 backdrop-blur-xl border-r border-primary-200 transition-transform duration-300 lg:relative lg:translate-x-0 lg:z-auto lg:h-[calc(100dvh-3.5rem)] ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >


        <div className="flex-1 overflow-y-auto p-3">
          {projects.length === 0 && (
            <p className="px-2 py-8 text-center text-sm text-text-tertiary">
              Henüz proje yok.
            </p>
          )}

          {projects.map((project) => (
            <button
              key={project.id}
              onClick={() => {
                onSelect(project.id);
                onClose();
              }}
              className={`group mb-1 flex w-full items-center gap-3 rounded-sm px-3 py-2.5 text-left text-sm transition ${
                project.id === activeProjectId
                  ? "bg-primary-50 text-primary-700 font-semibold"
                  : "text-text-secondary hover:bg-surface-secondary"
              }`}
            >
              <svg className="size-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12.75V12A2.25 2.25 0 014.5 9.75h15A2.25 2.25 0 0121.75 12v.75m-8.69-6.44l-2.12-2.12a1.5 1.5 0 00-1.061-.44H4.5A2.25 2.25 0 002.25 6v12a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9a2.25 2.25 0 00-2.25-2.25h-5.379a1.5 1.5 0 01-1.06-.44z" />
              </svg>
              <span className="truncate">{project.name}</span>

              {isProjectCompleted(project) && (
                <svg className="size-4.5 shrink-0 text-success" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                </svg>
              )}

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete(project.id);
                }}
                className="ml-auto grid size-6 shrink-0 place-items-center rounded-sm text-text-disabled opacity-0 transition hover:bg-error/10 hover:text-error group-hover:opacity-100"
              >
                <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </button>
          ))}
        </div>

        <div className="border-t border-primary-200 p-3">
          <button
            onClick={() => {
              onNew();
              onClose();
            }}
            className="flex w-full items-center gap-3 rounded-sm px-3 py-2.5 text-sm font-semibold text-primary-700 transition hover:bg-primary-50"
          >
            <svg className="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
            Yeni Proje
          </button>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
