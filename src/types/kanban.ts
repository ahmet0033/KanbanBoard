export type Priority = "Düşük" | "Orta" | "Yüksek";

export type Task = {
  id: string;
  title: string;
  description: string;
  priority: Priority;
  createdAt: string;
};

export type Column = {
  id: string;
  title: string;
  tasks: Task[];
};

export type Project = {
  id: string;
  name: string;
  description: string;
  createdAt: string;
  columns: Column[];
};

export type SortMode =
  | "default"
  | "priority-asc"
  | "priority-desc"
  | "newest"
  | "oldest"
  | "alpha-asc"
  | "alpha-desc";
