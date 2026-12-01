export default function Loading() {
  return (
    <main
      aria-busy="true"
      aria-label="Loading addition calculator"
      className="flex min-h-screen items-center justify-center px-4 py-12 sm:px-6"
    >
      <section className="border-border bg-card w-full max-w-xl rounded-[var(--radius-container)] border p-6 shadow-sm motion-safe:animate-pulse sm:p-8">
        <div className="mb-8 space-y-3">
          <div className="rounded-control bg-muted h-9 w-2/3" />
          <div className="rounded-control bg-muted h-6 w-full max-w-sm" />
        </div>
        <div className="mb-6 grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-end gap-3 sm:gap-4">
          <div className="rounded-control bg-muted h-20" />
          <div className="rounded-control bg-muted h-8 w-6" />
          <div className="rounded-control bg-muted h-20" />
        </div>
        <div className="rounded-control bg-muted h-12" />
      </section>
    </main>
  );
}
