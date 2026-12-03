export default function Loading() {
  return (
    <main
      aria-busy="true"
      aria-label="Loading app"
      className="grid min-h-svh place-items-center px-6 py-12"
    >
      <section className="border-border bg-card w-full max-w-2xl rounded-[var(--radius-container)] border p-8 sm:p-12">
        <div className="bg-muted h-1 w-12 animate-pulse rounded-full" />
        <div className="bg-muted mt-8 h-12 w-56 animate-pulse rounded-md" />
        <div className="bg-muted mt-4 h-6 w-72 max-w-full animate-pulse rounded-md" />
      </section>
    </main>
  );
}
