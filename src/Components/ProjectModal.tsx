import { useState } from "react";
import Modal from "./Modal";
import TextField from "./TextField";

type ProjectModalProps = {
  open: boolean;
  onClose: () => void;
  onCreate: (name: string, description: string) => void;
};

function ProjectModal({ open, onClose, onCreate }: ProjectModalProps) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    onCreate(name.trim(), description.trim());
    setName("");
    setDescription("");
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} title="Yeni Proje" subtitle="Yeni bir proje için boş bir pano oluşturun.">
      <form onSubmit={handleSubmit} className="space-y-4">
        <TextField
          label="Proje Adı"
          placeholder="ör. Web Sitesi Yeniden Tasarımı"
          value={name}
          onChange={(e) => setName(e.target.value)}
          autoFocus
        />

        <TextField
          label="Açıklama"
          placeholder="Proje hakkında kısa bir not…"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          multiline
          rows={2}
        />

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
            Oluştur
          </button>
        </div>
      </form>
    </Modal>
  );
}

export default ProjectModal;
