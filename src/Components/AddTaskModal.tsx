import { useState } from "react";
import Modal from "./Modal";
import TextField from "./TextField";
import type { Priority } from "../types/kanban";

type AddTaskModalProps = {
  open: boolean;
  onClose: () => void;
  onAdd: (title: string, description: string, priority: Priority) => void;
};

const priorities: Priority[] = ["Düşük", "Orta", "Yüksek"];

function AddTaskModal({ open, onClose, onAdd }: AddTaskModalProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<Priority>("Orta");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAdd(title.trim(), description.trim(), priority);
    setTitle("");
    setDescription("");
    setPriority("Orta");
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} title="Görev Ekle" subtitle="Mevcut projeye yeni bir görev ekleyin.">
      <form onSubmit={handleSubmit} className="space-y-4">
        <TextField
          label="Başlık"
          placeholder="Ne yapılması gerekiyor?"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          autoFocus
        />

        <TextField
          label="Açıklama"
          placeholder="Detay ekle…"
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

        <div className="flex justify-end gap-3 pt-2">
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
            Görev Ekle
          </button>
        </div>
      </form>
    </Modal>
  );
}

export default AddTaskModal;
