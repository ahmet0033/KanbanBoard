import emptyIllustration from "../assets/project_placeholder.svg"
type EmptyProjectsProps = {
  onCreate: () => void;
};

function EmptyProjects({ onCreate }: EmptyProjectsProps) {
  return (
    <main className="flex flex-1 items-center justify-center px-6 py-16">
      <div className="mx-auto max-w-md text-center">
        <img src={emptyIllustration} alt="Proje" />
        <h2 className="mb-2 font-heading text-2xl font-bold tracking-tight text-primary-900">
          Henüz projeniz yok
        </h2>

        <p className="mb-8 text-sm leading-6 text-text-secondary">
          İlk projenizi oluşturarak çalışmaya başlayın.
        </p>

        <button
          onClick={onCreate}
          className="inline-flex items-center gap-2 rounded-sm bg-primary-900 px-6 py-3 text-sm font-semibold text-text-inverse transition hover:bg-primary-800"
        >
          <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
          Proje Oluştur
        </button>
      </div>
    </main>
  );
}

export default EmptyProjects;
