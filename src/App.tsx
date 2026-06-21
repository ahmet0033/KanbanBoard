import { useState, useEffect, useCallback } from "react";
import { DndContext, DragOverlay, useSensor, useSensors, PointerSensor, KeyboardSensor, type DragEndEvent } from "@dnd-kit/core";
import { sortableKeyboardCoordinates } from "@dnd-kit/sortable";
import "./App.css";
import Navbar from "./Components/Navbar";
import Sidebar from "./Components/Sidebar";
import KanbanBoard from "./Components/KanbanBoard";
import AddTaskModal from "./Components/AddTaskModal";
import EditTaskModal from "./Components/EditTaskModal";
import ProjectModal from "./Components/ProjectModal";
import ConfirmModal from "./Components/ConfirmModal";
import EmptyProjects from "./Components/EmptyProjects";
import type { Column, Project, Task, Priority } from "./types/kanban";

const STORAGE_KEY = "kanban-projects";

function loadProjects(): Project[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch { /* ignore parse errors */ }
  return [];
}

function App() {
  const [projects, setProjects] = useState<Project[]>(loadProjects);
  const [activeProjectId, setActiveProjectId] = useState(projects[0]?.id ?? "");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeDragTask, setActiveDragTask] = useState<{
    task: Task;
    columnId: string;
  } | null>(null);

  const [addColumnId, setAddColumnId] = useState<string | null>(null);
  const [editTask, setEditTask] = useState<Task | null>(null);
  const [projectModalOpen, setProjectModalOpen] = useState(false);
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);
  const [projectToDelete, setProjectToDelete] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
  }, [projects]);

  const activeProject = projects.find((p) => p.id === activeProjectId);

  const updateProject = useCallback(
    (updater: (p: Project) => Project) => {
      setProjects((prev) =>
        prev.map((p) => (p.id === activeProjectId ? updater(p) : p))
      );
    },
    [activeProjectId]
  );

  const handleRenameProject = (name: string) => {
    updateProject((p) => ({ ...p, name }));
  };

  const handleAddTask = (
    columnId: string,
    title: string,
    description: string,
    priority: Priority
  ) => {
    const newTask: Task = {
      id: crypto.randomUUID(),
      title,
      description,
      priority,
      createdAt: new Date().toISOString(),
    };
    updateProject((p) => ({
      ...p,
      columns: p.columns.map((c) =>
        c.id === columnId
          ? { ...c, tasks: [newTask, ...c.tasks] }
          : c
      ),
    }));
  };

  const handleEditTask = (
    taskId: string,
    title: string,
    description: string,
    priority: Priority
  ) => {
    updateProject((p) => ({
      ...p,
      columns: p.columns.map((c) => ({
        ...c,
        tasks: c.tasks.map((t) =>
          t.id === taskId ? { ...t, title, description, priority } : t
        ),
      })),
    }));
  };

  const handleDeleteTask = (taskId: string) => {
    updateProject((p) => ({
      ...p,
      columns: p.columns.map((c) => ({
        ...c,
        tasks: c.tasks.filter((t) => t.id !== taskId),
      })),
    }));
  };

  const handleAddProject = (name: string, description: string) => {
    const newProject: Project = {
      id: crypto.randomUUID(),
      name,
      description,
      createdAt: new Date().toISOString(),
      columns: [
        { id: "todo", title: "Yapılacak", tasks: [] },
        { id: "progress", title: "Devam Ediyor", tasks: [] },
        { id: "review", title: "İnceleme", tasks: [] },
        { id: "done", title: "Tamamlandı", tasks: [] },
      ],
    };
    setProjects((prev) => [...prev, newProject]);
    setActiveProjectId(newProject.id);
  };

  const handleDeleteProject = (id: string) => {
    const remaining = projects.filter((p) => p.id !== id);
    setProjects(remaining);
    if (id === activeProjectId) {
      setActiveProjectId(remaining.length > 0 ? remaining[0].id : "");
    }
  };

  const handleEditDescription = (description: string) => {
    updateProject((p) => ({ ...p, description }));
  };

  const handleExport = () => {
    if (!activeProject) return;
    const json = JSON.stringify(activeProject, null, 2);
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${activeProject.name.replace(/[^a-z0-9ığüşöçİĞÜŞÖÇ\s-]/gi, "")}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (json: string) => {
    try {
      const data = JSON.parse(json);
      if (!data.name || !Array.isArray(data.columns)) {
        throw new Error("Geçersiz proje dosyası");
      }
      const project: Project = {
        id: crypto.randomUUID(),
        name: data.name,
        description: data.description || "",
        createdAt: new Date().toISOString(),
        columns: data.columns.map((c: any) => ({
          id: c.id || crypto.randomUUID(),
          title: c.title || "Sütun",
          tasks: Array.isArray(c.tasks)
            ? c.tasks.map((t: any) => ({
                id: t.id || crypto.randomUUID(),
                title: t.title || "",
                description: t.description || "",
                priority: (["Düşük", "Orta", "Yüksek"].includes(t.priority) ? t.priority : "Orta") as Priority,
                createdAt: t.createdAt || new Date().toISOString(),
              }))
            : [],
        })),
      };
      setProjects((prev) => [...prev, project]);
      setActiveProjectId(project.id);
    } catch {
      alert("Dosya okunamadı. Geçerli bir proje JSON dosyası seçin.");
    }
  };

  const handleReset = () => {
    if (projects.length === 0) return;
    updateProject((p) => ({
      ...p,
      columns: p.columns.map((c) => ({ ...c, tasks: [] })),
    }));
  };

  const handleDragEnd = (event: DragEndEvent) => {
    setActiveDragTask(null);
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    const fromColId = active.data.current?.columnId;
    const toColId = over.id as string;
    if (!fromColId || !toColId || fromColId === toColId) return;
    const taskId = active.id as string;
    updateProject((p) => {
      const fromCol = p.columns.find((c) => c.id === fromColId);
      const task = fromCol?.tasks.find((t) => t.id === taskId);
      if (!task) return p;
      return {
        ...p,
        columns: p.columns.map((c) => {
          if (c.id === fromColId)
            return { ...c, tasks: c.tasks.filter((t) => t.id !== taskId) };
          if (c.id === toColId)
            return { ...c, tasks: [...c.tasks, task] };
          return c;
        }),
      };
    });
  };

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );



  return (
    <DndContext
      sensors={sensors}
      onDragStart={(event) => {
        const data = event.active.data.current;
        if (data?.task) {
          setActiveDragTask({ task: data.task, columnId: data.columnId });
        }
      }}
      onDragEnd={handleDragEnd}
      onDragCancel={() => setActiveDragTask(null)}
    >
      <div className="min-h-dvh bg-background text-text-primary">
        <Navbar
          projectName={activeProject?.name ?? ""}
          onToggleSidebar={() => setSidebarOpen((p) => !p)}
          onNewProject={() => setProjectModalOpen(true)}
          onReset={() => setConfirmResetOpen(true)}
          onExport={handleExport}
          onImport={handleImport}
        />

        <div className="lg:flex">
          <Sidebar
            open={sidebarOpen}
            projects={projects}
            activeProjectId={activeProjectId}
            onSelect={setActiveProjectId}
            onNew={() => setProjectModalOpen(true)}
            onDelete={(id) => setProjectToDelete(id)}
            onClose={() => setSidebarOpen(false)}
          />

          {projects.length === 0 ? (
            <EmptyProjects onCreate={() => setProjectModalOpen(true)} />
          ) : (
            <KanbanBoard
            projectName={activeProject!.name}
            projectDescription={activeProject!.description}
            columns={activeProject!.columns}
            onRenameProject={handleRenameProject}
            onEditDescription={handleEditDescription}
            onDeleteTask={handleDeleteTask}
            onOpenEdit={(task) => setEditTask(task)}
            onOpenAdd={(columnId) => setAddColumnId(columnId)}
          />
          )}

        <AddTaskModal
          open={addColumnId !== null}
          onClose={() => setAddColumnId(null)}
          onAdd={(title, description, priority) => {
            if (addColumnId) handleAddTask(addColumnId, title, description, priority);
          }}
        />

        <EditTaskModal
          key={editTask?.id ?? "none"}
          open={editTask !== null}
          onClose={() => setEditTask(null)}
          task={editTask}
          onSave={(id, title, description, priority) => {
            handleEditTask(id, title, description, priority as Priority);
          }}
          onDelete={(id) => {
            handleDeleteTask(id);
            setEditTask(null);
          }}
        />

        </div>

        <ProjectModal
          open={projectModalOpen}
          onClose={() => setProjectModalOpen(false)}
          onCreate={handleAddProject}
        />

        <ConfirmModal
          open={confirmResetOpen}
          onClose={() => setConfirmResetOpen(false)}
          onConfirm={handleReset}
          title="Panoyu Sıfırla"
          message="Bu, tüm sütunlardaki görevleri kaldıracaktır. Bu işlem geri alınamaz."
          confirmLabel="Tüm görevleri temizle"
          destructive
        />

        <ConfirmModal
          open={projectToDelete !== null}
          onClose={() => setProjectToDelete(null)}
          onConfirm={() => {
            if (projectToDelete) handleDeleteProject(projectToDelete);
            setProjectToDelete(null);
          }}
          title="Projeyi Sil"
          message="Bu projeyi ve içindeki tüm görevleri silmek istediğinize emin misiniz? Bu işlem geri alınamaz."
          confirmLabel="Projeyi sil"
          destructive
        />

        <DragOverlay>
          {activeDragTask ? (
            <div className="rounded-lg border-2 border-primary-400 bg-surface p-4 shadow-xl">
              <div className="mb-2 font-heading text-base font-semibold text-text-primary">
                {activeDragTask.task.title}
              </div>
              <p className="text-sm text-text-secondary">
                {activeDragTask.task.description}
              </p>
            </div>
          ) : null}
        </DragOverlay>
      </div>
    </DndContext>
  );
}

export default App;
