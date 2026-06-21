import { useState } from "react";
import Modal from "./Modal";
import TextField from "./TextField";
import type { Priority, Task } from "../types/kanban";

type EditTaskModalProps = {
  open: boolean;
  onClose: () => void;
  task: Task | null;
  onSave: (id: string, title: string, description: string, priority: Priority) => void;
  onDelete: (id: string) => void;
};

const priorities: Priority[] = ["Düşük", "Orta", "Yüksek"];

function EditTaskModal({ open, onClose, task, onSave, onDelete }: EditTaskModalProps) {
  const [title, setTitle] = useState(task?.title ?? "");
  const [description, setDescription] = useState(task?.description ?? "");
  const [priority, setPriority] = useState<Priority>(task?.priority ?? "Orta");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!task || !title.trim()) return;
    onSave(task.id, title.trim(), description.trim(), priority);
    onClose();
  };

  const handleDelete = () => {
    if (!task) return;
    onDelete(task.id);
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} title="Görevi Düzenle" subtitle="Görev detaylarını güncelleyin veya önceliğini değiştirin.">
      <form onSubmit={handleSubmit} className="space-y-4">
        <TextField
          label="Başlık"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          autoFocus
        />

        <TextField
          label="Açıklama"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          multiline
          rows={3}
        />

        <div>
          <label className="mb-1.5 block text-sm font-semibold text-text-primary">
            Öncelik
          </label>
          <div className="flex gap-2">
            {priorities.map((p) => (
              <button
                type="button"
                key={p}
                onClick={() => setPriority(p)}
                className={`rounded-sm px-4 py-2 text-sm font-semibold transition ${
                  priority === p
                    ? p === "Yüksek"
                      ? "bg-error/10 text-error ring-2 ring-error/30"
                      : p === "Orta"
                        ? "bg-warning/10 text-warning ring-2 ring-warning/30"
                        : "bg-success/10 text-success ring-2 ring-success/30"
                    : "bg-surface-secondary text-text-tertiary hover:bg-border"
                }`}
              >
                {p} öncelik
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between pt-2">
          <button
            type="button"
            onClick={handleDelete}
            className="rounded-sm border border-error/30 px-4 py-2 text-sm font-semibold text-error transition hover:bg-error/10"
          >
            Sil
          </button>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded-sm border border-primary-200 px-4 py-2 text-sm font-semibold text-primary-700 transition hover:bg-primary-50"
            >
              İptal
            </button>
            <button
              type="submit"
              className="rounded-sm bg-primary-900 px-5 py-2 text-sm font-semibold text-text-inverse transition hover:bg-primary-800"
            >
              Kaydet
            </button>
          </div>
        </div>
      </form>
    </Modal>
  );
}

export default EditTaskModal;
