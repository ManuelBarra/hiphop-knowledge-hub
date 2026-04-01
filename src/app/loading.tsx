export default function Loading() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div
          className="w-8 h-8 rounded-full border-2 border-[var(--border-subtle)] border-t-[var(--accent)] animate-spin"
          aria-label="Cargando"
          role="status"
        />
        <p className="text-[10px] uppercase tracking-[0.2em] text-[var(--content-muted)]">
          Cargando
        </p>
      </div>
    </div>
  )
}
