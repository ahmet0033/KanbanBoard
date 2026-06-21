import { useRef } from "react";

type NavbarProps = {
  projectName: string;
  onToggleSidebar: () => void;
  onNewProject: () => void;
  onReset: () => void;
  onExport: () => void;
  onImport: (json: string) => void;
};

function Navbar({ projectName: _projectName, onToggleSidebar, onNewProject, onReset, onExport, onImport }: NavbarProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      onImport(reader.result as string);
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  return (
    <nav className="sticky top-0 z-20 border-b border-primary-200 bg-surface/80 backdrop-blur-xl">
      <div className="flex h-14">
        <div className="hidden w-72 items-center border-r border-primary-200 px-6 lg:flex">
          <span className="font-heading text-sm font-semibold tracking-tight text-text-secondary">
            Projeler
          </span>
        </div>

        <div className="flex flex-1 items-center px-6">
          <div className="mx-auto flex w-full max-w-7xl items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={onToggleSidebar}
                className="grid size-9 place-items-center rounded-sm text-text-primary transition hover:bg-surface-secondary lg:hidden"
                title="Kenar çubuğunu aç/kapat"
              >
                <svg className="size-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                </svg>
              </button>

              <span className="font-heading text-xl font-bold tracking-tight text-primary-900">
                Proje Yönetim
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={onExport}
                className="flex items-center gap-1.5 rounded-sm border border-border px-3 py-2 text-sm font-semibold text-text-primary transition hover:bg-surface-secondary"
                title="Projeyi JSON olarak dışa aktar"
              >
                <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 15 3 9m0 0 6-6M3 9h12a6 6 0 010 12h-3" />
                </svg>
                Dışa Aktar
              </button>

              <button
                onClick={() => fileInputRef.current?.click()}
                className="flex items-center gap-1.5 rounded-sm border border-border px-3 py-2 text-sm font-semibold text-text-primary transition hover:bg-surface-secondary"
                title="JSON dosyasından proje içe aktar"
              >
                <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v13.5m0 0l-4.5-4.5m4.5 4.5l4.5-4.5M3 19.5h18" />
                </svg>
                İçe Aktar
              </button>

              <input
                ref={fileInputRef}
                type="file"
                accept=".json"
                onChange={handleFileSelect}
                className="hidden"
              />

              <button
                onClick={onReset}
                className="flex items-center gap-1.5 rounded-sm border border-border px-3 py-2 text-sm font-semibold text-text-primary transition hover:bg-error/10 hover:text-error"
                title="Tüm görevleri temizle"
              >
                <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182" />
                </svg>
                Sıfırla
              </button>

              <button
                onClick={onNewProject}
                className="flex items-center gap-1.5 rounded-sm bg-primary-900 px-4 py-2 text-sm font-semibold text-text-inverse transition hover:bg-primary-800"
              >
                <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                </svg>
                Yeni
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
